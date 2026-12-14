import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { realtimeService } from '@/services/realtime.service';
import { matchService } from '@/services/match.service';
import { openSseConnection } from '@/utils/sse-client';
import { API_BASE_URL } from '@/utils/http-client';
import { queryKeys } from '@/utils/query-keys';
import { ApiError } from '@/types/api';
import type {
    LiveChannelState,
    LiveMatchChange,
    RealtimeConnectionStatus,
    RealtimeMatchEventPayload,
} from '@/types/realtime';
import type { MatchPublicResponse } from '@/types/match';
import type { MatchListItemResponse, MatchListResponse } from '@/types/match-list';
import type { InfiniteData, QueryClient } from '@tanstack/react-query';

const TOO_MANY_REQUESTS = 429;
const LIST_REFRESH_EVENTS = new Set(['match_started', 'match_finished']);

function applyMatchToLists(queryClient: QueryClient, matchId: string, match: MatchPublicResponse) {
    queryClient.setQueriesData<MatchListItemResponse[]>({ queryKey: queryKeys.matches.ranges() }, (items) =>
        Array.isArray(items)
            ? items.map((item) => (item.match_id === matchId ? mergeMatchIntoListItem(item, match) : item))
            : items
    );
    queryClient.setQueriesData<InfiniteData<MatchListResponse>>(
        { queryKey: queryKeys.matches.lists() },
        (data) => {
            if (!data) return data;
            return {
                ...data,
                pages: data.pages.map((page) => ({
                    ...page,
                    items: page.items.map((item) =>
                        item.match_id === matchId ? mergeMatchIntoListItem(item, match) : item
                    ),
                })),
            };
        }
    );
}

function mergeMatchIntoListItem(item: MatchListItemResponse, match: MatchPublicResponse): MatchListItemResponse {
    return {
        ...item,
        status: match.status,
        team1: match.team1,
        team2: match.team2,
        winner_id: match.winner_id,
        clock_seconds: match.clock_seconds,
        clock_running: match.clock_running,
        current_period: match.current_period,
        scheduled_date: match.scheduled_date ?? item.scheduled_date,
    };
}

const RECONNECT_BASE_DELAY_MS = 1000;
const RECONNECT_MAX_DELAY_MS = 15000;
// Partida: espera 1, 2, 4, 8 s e fica em 8 s. Depois de 30 s sem canal a tela assume que caiu de vez.
const MATCH_RECONNECT_MAX_DELAY_MS = 8000;
const MATCH_FAILED_AFTER_MS = 30000;
// Rede cheia: consulta pública a cada 15 s e uma nova tentativa de canal a cada 60 s.
const CROWDED_POLL_MS = 15000;
const CROWDED_RETRY_MS = 60000;
// Duas vezes o batimento do backend (15 s) sem notícia do canal: caiu.
const MATCH_SILENCE_MS = 35000;
const HEARTBEAT_EVENT = 'heartbeat';

type MatchLiveHandler = (change: LiveMatchChange) => void;

function isConnectionLimit(data: string): boolean {
    try {
        const parsed: unknown = JSON.parse(data);
        return typeof parsed === 'object' && parsed !== null && 'code' in parsed && parsed.code === 'connection_limit';
    } catch {
        return false;
    }
}

// Canal de uma partida em andamento. Cada mudança chega em onChange com a partida de antes e a de depois,
// para a tela decidir o que destacar. retry() zera a espera e tenta já (toque em "Toque para recarregar").
export function useMatchLive(matchId: string | undefined, onChange?: MatchLiveHandler) {
    const queryClient = useQueryClient();
    const [state, setState] = useState<LiveChannelState>('closed');
    const [reconnectedAt, setReconnectedAt] = useState<number | null>(null);
    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;
    const retryRef = useRef<() => void>(() => undefined);

    useEffect(() => {
        if (!matchId) {
            setState('closed');
            return;
        }

        const detailKey = queryKeys.matches.detail(matchId);
        let mounted = true;
        // Cada tentativa de conexão tem um número; a que não é mais a atual para em cada await e
        // ignora os próprios eventos. Sem isso, duas tentativas juntas abrem dois canais e um vaza.
        let generation = 0;
        let attempt = 0;
        let lostAt: number | null = null;
        let crowded = false;
        let closeConnection: (() => void) | null = null;
        let timer: ReturnType<typeof setTimeout> | null = null;
        let pollTimer: ReturnType<typeof setInterval> | null = null;
        let watchdog: ReturnType<typeof setTimeout> | null = null;

        const clearTimers = () => {
            if (timer) clearTimeout(timer);
            if (pollTimer) clearInterval(pollTimer);
            if (watchdog) clearTimeout(watchdog);
            timer = null;
            pollTimer = null;
            watchdog = null;
        };

        const disconnect = () => {
            generation += 1;
            closeConnection?.();
            closeConnection = null;
        };

        const apply = (event: LiveMatchChange['event'] | null, next: MatchPublicResponse) => {
            const previous = queryClient.getQueryData<MatchPublicResponse>(detailKey);
            queryClient.setQueryData(detailKey, next);
            if (event) onChangeRef.current?.({ event, next, previous });
        };

        const finish = () => {
            clearTimers();
            disconnect();
            setState('closed');
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        };

        // GET da partida. Devolve false quando ela não está mais em andamento (não há canal para abrir).
        // Na primeira abertura não avisa a tela: o que mudou desde o cache não é "enquanto você estava fora".
        const sync = async (): Promise<boolean> => {
            try {
                const next = await matchService.getMatchState(matchId);
                if (!mounted) return false;
                apply(crowded ? 'poll' : lostAt !== null ? 'sync' : null, next);
                if (next.status !== 'IN_PROGRESS') {
                    finish();
                    return false;
                }
            } catch (error) {
                console.error('Falha ao reconciliar estado da partida:', error);
            }
            return true;
        };

        const scheduleReconnect = () => {
            if (!mounted) return;
            disconnect();
            if (timer) clearTimeout(timer);
            if (watchdog) clearTimeout(watchdog);
            lostAt ??= Date.now();
            setState(Date.now() - lostAt >= MATCH_FAILED_AFTER_MS ? 'failed' : 'reconnecting');
            const delay = Math.min(RECONNECT_BASE_DELAY_MS * 2 ** attempt, MATCH_RECONNECT_MAX_DELAY_MS);
            attempt += 1;
            timer = setTimeout(connect, delay);
        };

        // Rede que troca (Wi-Fi ↔ 4G) pode deixar o canal meio aberto, sem erro. O backend manda batimento a cada
        // 15 s; sem nada por 35 s (ou uma tentativa que não termina), o canal é dado como caído.
        const armWatchdog = (owner: number) => {
            if (watchdog) clearTimeout(watchdog);
            watchdog = setTimeout(() => {
                if (owner === generation) scheduleReconnect();
            }, MATCH_SILENCE_MS);
        };

        const enterCrowded = () => {
            if (!mounted) return;
            disconnect();
            clearTimers();
            crowded = true;
            setState('crowded');
            pollTimer = setInterval(sync, CROWDED_POLL_MS);
            timer = setTimeout(connect, CROWDED_RETRY_MS);
        };

        // O canal só vale como aberto no primeiro sinal de vida: com a rede cheia o backend aceita a conexão
        // e logo manda o erro, e a tela não pode piscar entre "ao vivo" e "rede cheia".
        const confirmOpen = () => {
            if (lostAt !== null) setReconnectedAt(Date.now());
            if (crowded && pollTimer) clearInterval(pollTimer);
            pollTimer = null;
            attempt = 0;
            lostAt = null;
            crowded = false;
            setState('open');
        };

        const connect = async () => {
            if (!mounted) return;
            disconnect();
            const owner = generation;
            const current = () => mounted && owner === generation;
            if (timer) clearTimeout(timer);
            timer = null;
            if (lostAt === null && !crowded) setState('connecting');
            armWatchdog(owner);

            if (!(await sync()) || !current()) return;

            try {
                const { ticket } = await realtimeService.issueTicket('match', matchId);
                if (!current()) return;

                const url = `${API_BASE_URL}/match/${matchId}/live?ticket=${encodeURIComponent(ticket)}`;
                closeConnection = openSseConnection(url, {
                    onOpen: () => {
                        if (!current()) return;
                        armWatchdog(owner);
                        if (!crowded) confirmOpen();
                    },
                    onEvent: (event) => {
                        if (!current()) return;
                        armWatchdog(owner);
                        if (event.event === 'error') {
                            if (isConnectionLimit(event.data)) enterCrowded();
                            return;
                        }
                        if (crowded) confirmOpen();
                        if (event.event === HEARTBEAT_EVENT) return;
                        try {
                            const payload: RealtimeMatchEventPayload = JSON.parse(event.data);
                            if (payload.match) apply(payload.event, payload.match);
                            if (payload.event === 'match_finished') finish();
                        } catch (error) {
                            console.error('Falha ao processar evento em tempo real:', error);
                        }
                    },
                    onError: () => {
                        if (current()) scheduleReconnect();
                    },
                    onClose: () => {
                        if (current()) scheduleReconnect();
                    },
                });
            } catch (error) {
                if (!current()) return;
                if (error instanceof ApiError && error.status === TOO_MANY_REQUESTS) {
                    enterCrowded();
                    return;
                }
                console.error('Falha ao abrir conexão em tempo real:', error);
                scheduleReconnect();
            }
        };

        // Volta do segundo plano (ou toque em "Toque para recarregar"): o que aconteceu fora entra como
        // "enquanto você estava fora", e a tela mostra na hora que está reconectando.
        const reconnectNow = () => {
            if (!mounted) return;
            clearTimers();
            attempt = 0;
            crowded = false;
            lostAt = Date.now();
            setState('reconnecting');
            connect();
        };
        retryRef.current = reconnectNow;

        connect();

        // Só o segundo plano de verdade derruba o canal: no iOS puxar a central de controle passa por
        // "inactive" e o canal continua bom. Em segundo plano nada fica tentando conectar.
        let backgrounded = false;
        const appStateSubscription = AppState.addEventListener('change', (nextState: AppStateStatus) => {
            if (nextState === 'background') {
                clearTimers();
                disconnect();
                backgrounded = true;
            } else if (nextState === 'active' && backgrounded) {
                backgrounded = false;
                reconnectNow();
            }
        });

        return () => {
            mounted = false;
            retryRef.current = () => undefined;
            appStateSubscription.remove();
            clearTimers();
            disconnect();
        };
    }, [matchId, queryClient]);

    const retry = useCallback(() => retryRef.current(), []);

    return { state, reconnectedAt, retry };
}

export function useSeasonLive(seasonId: string | undefined) {
    const queryClient = useQueryClient();
    const [status, setStatus] = useState<RealtimeConnectionStatus>('idle');

    useEffect(() => {
        if (!seasonId) {
            setStatus('idle');
            return;
        }

        let mounted = true;
        let attempt = 0;
        let closeConnection: (() => void) | null = null;
        let reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

        const reconcile = () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
        };

        const scheduleReconnect = () => {
            if (!mounted) return;
            setStatus('reconnecting');
            const delay = Math.min(RECONNECT_BASE_DELAY_MS * 2 ** attempt, RECONNECT_MAX_DELAY_MS);
            attempt += 1;
            reconnectTimeout = setTimeout(connect, delay);
        };

        const connect = async () => {
            if (!mounted) return;
            setStatus(attempt === 0 ? 'connecting' : 'reconnecting');

            reconcile();

            try {
                const { ticket } = await realtimeService.issueTicket('season', seasonId);
                if (!mounted) return;

                const url = `${API_BASE_URL}/season/${seasonId}/live?ticket=${encodeURIComponent(ticket)}`;

                closeConnection = openSseConnection(url, {
                    onOpen: () => {
                        if (!mounted) return;
                        attempt = 0;
                        setStatus('open');
                    },
                    onEvent: (event) => {
                        if (!mounted) return;
                        try {
                            const payload: RealtimeMatchEventPayload = JSON.parse(event.data);
                            if (payload.match) {
                                queryClient.setQueryData(
                                    queryKeys.matches.detail(payload.match_id),
                                    payload.match
                                );
                                applyMatchToLists(queryClient, payload.match_id, payload.match);
                            }
                            if (LIST_REFRESH_EVENTS.has(payload.event)) {
                                queryClient.invalidateQueries({ queryKey: queryKeys.matches.lists() });
                            }
                            if (payload.event === 'match_finished') {
                                queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
                            }
                        } catch (error) {
                            console.error('Falha ao processar evento em tempo real:', error);
                        }
                    },
                    onError: () => scheduleReconnect(),
                    onClose: () => scheduleReconnect(),
                });
            } catch (error) {
                console.error('Falha ao abrir conexão em tempo real:', error);
                scheduleReconnect();
            }
        };

        connect();

        let appState = AppState.currentState;
        const handleAppStateChange = (nextState: AppStateStatus) => {
            const cameToForeground = /inactive|background/.test(appState) && nextState === 'active';
            appState = nextState;
            if (!cameToForeground || !mounted) return;

            attempt = 0;
            if (reconnectTimeout) {
                clearTimeout(reconnectTimeout);
                reconnectTimeout = null;
            }
            closeConnection?.();
            closeConnection = null;
            connect();
        };
        const appStateSubscription = AppState.addEventListener('change', handleAppStateChange);

        return () => {
            mounted = false;
            appStateSubscription.remove();
            if (reconnectTimeout) {
                clearTimeout(reconnectTimeout);
            }
            closeConnection?.();
        };
    }, [seasonId, queryClient]);

    return { status };
}
