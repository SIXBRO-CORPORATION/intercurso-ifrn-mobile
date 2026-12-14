import { useCallback, useEffect, useRef, useState } from 'react';
import type { IconName } from '@/components/ui';
import { useMatchDetails } from '@/hooks/useMatches';
import { useMatchLive } from '@/hooks/useRealtime';
import type { EventType } from '@/types/enums';
import type { MatchPublicResponse, MatchTimelineEventResponse } from '@/types/match';
import type { LiveMatchChange } from '@/types/realtime';
import { newEvents, removedEvents } from '../live-timeline';

export type LiveToastData = {
    id: number;
    icon?: IconName;
    title?: string;
    text: string;
    // light: o apito final, em branco.
    tone: 'live' | 'neutral' | 'light';
};

const BUMP_MS = 700;
const FLASH_MS = 1800;
const GOAL_TOAST_MS = 2600;
const NEUTRAL_TOAST_MS = 3000;
const FINAL_TOAST_MS = 3600;

const SCORING: ReadonlySet<EventType> = new Set<EventType>(['GOAL', 'POINT']);
const FLASHED: ReadonlySet<EventType> = new Set<EventType>(['GOAL', 'POINT', 'CARD_YELLOW', 'CARD_RED', 'PENALTY_GOAL', 'PENALTY_MISS']);
const ANNULLABLE: ReadonlySet<EventType> = new Set<EventType>(['GOAL', 'POINT', 'CARD_YELLOW', 'CARD_RED', 'PENALTY_GOAL']);

function playerName(match: MatchPublicResponse, playerId: string | null | undefined): string {
    const player = [...match.team1_players, ...match.team2_players].find((p) => p.user_id === playerId);
    return player?.name ?? 'Jogador';
}

function teamName(match: MatchPublicResponse, teamId: string | null | undefined): string {
    if (teamId === match.team1?.team_id) return match.team1.name;
    if (teamId === match.team2?.team_id) return match.team2.name;
    return '';
}

function annulledText(match: MatchPublicResponse, event: MatchTimelineEventResponse): string {
    const name = playerName(match, event.player_id);
    if (event.event_type === 'GOAL') return `Gol de ${name} anulado`;
    if (event.event_type === 'POINT') return `Ponto de ${name} anulado`;
    if (event.event_type === 'PENALTY_GOAL') return `Pênalti de ${name} anulado`;
    return `Cartão de ${name} anulado`;
}

// A partida ao vivo como a tela mostra: dados, canal e as microrrespostas de cada lance
// (placar que cresce, lance destacado, aviso no topo). Lances anulados ficam na memória da tela:
// o backend apaga o evento, mas quem viu o gol precisa entender por que o placar voltou.
export function useLiveMatch(matchId: string) {
    const { data: match, error, refetch } = useMatchDetails(matchId);
    const [annulled, setAnnulled] = useState<MatchTimelineEventResponse[]>([]);
    const [bump, setBump] = useState<1 | 2 | null>(null);
    const [flashId, setFlashId] = useState<string | null>(null);
    const [toast, setToast] = useState<LiveToastData | null>(null);
    const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

    const later = useCallback((key: string, ms: number, fn: () => void) => {
        clearTimeout(timers.current[key]);
        timers.current[key] = setTimeout(fn, ms);
    }, []);

    useEffect(() => {
        const pending = timers.current;
        return () => Object.values(pending).forEach(clearTimeout);
    }, []);

    const showToast = useCallback(
        (data: Omit<LiveToastData, 'id'>, ms: number) => {
            setToast({ ...data, id: Date.now() });
            later('toast', ms, () => setToast(null));
        },
        [later]
    );

    const onChange = useCallback(
        ({ event, next, previous }: LiveMatchChange) => {
            if (!previous) return;
            if (previous.status === 'IN_PROGRESS' && next.status === 'FINISHED') {
                const winner = next.winner_id ? teamName(next, next.winner_id) : '';
                const text = winner ? `${winner} venceu` : 'Empate';
                showToast({ title: 'FIM', text, tone: 'light' }, FINAL_TOAST_MS);
            }
            const added = newEvents(previous.timeline, next.timeline);
            const removed = removedEvents(previous.timeline, next.timeline).filter((e) => ANNULLABLE.has(e.event_type));

            if (removed.length > 0) {
                setAnnulled((current) => [...current, ...removed]);
                showToast({ icon: 'undo', text: annulledText(previous, removed[0]), tone: 'neutral' }, NEUTRAL_TOAST_MS);
            }
            if (added.length === 0) return;

            // Na volta da conexão, tudo o que aconteceu fora entra junto e sem festa.
            if (event === 'sync') {
                const count = added.filter((e) => FLASHED.has(e.event_type)).length;
                if (count > 0) {
                    const text = `${count} ${count > 1 ? 'lances' : 'lance'} enquanto você estava fora`;
                    showToast({ icon: 'history', text, tone: 'neutral' }, NEUTRAL_TOAST_MS);
                }
                return;
            }

            const latest = added[added.length - 1];
            if (FLASHED.has(latest.event_type)) {
                setFlashId(latest.event_id);
                later('flash', FLASH_MS, () => setFlashId(null));
            }
            const scored = added.filter((e) => SCORING.has(e.event_type)).pop();
            if (!scored) return;
            setBump(scored.team_id === next.team1?.team_id ? 1 : 2);
            later('bump', BUMP_MS, () => setBump(null));
            if (scored.event_type === 'GOAL') {
                const text = `${playerName(next, scored.player_id)} (${teamName(next, scored.team_id)})`;
                showToast({ icon: 'sports_soccer', title: 'GOL', text, tone: 'live' }, GOAL_TOAST_MS);
            }
        },
        [later, showToast]
    );

    // Quem viu o jogo ao vivo nesta tela continua com a linha do tempo ao vivo depois do apito.
    const [watchedLive, setWatchedLive] = useState(false);
    useEffect(() => {
        if (match?.status === 'IN_PROGRESS') setWatchedLive(true);
    }, [match?.status]);

    const { state, reconnectedAt, retry } = useMatchLive(
        match?.status === 'IN_PROGRESS' ? matchId : undefined,
        onChange
    );

    return { match, error, refetch, state, reconnectedAt, retry, annulled, bump, flashId, toast, watchedLive };
}
