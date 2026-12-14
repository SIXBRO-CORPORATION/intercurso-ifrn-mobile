import type { MatchPublicResponse } from './match';

export type LiveChannelType = 'match' | 'season';

export interface LiveTicketRequest {
    channel_type: LiveChannelType;
    channel_id: string;
}

export interface LiveTicketResponse {
    ticket: string;
    expires_in_seconds: number;
}

export type RealtimeMatchEventType =
    | 'match_started'
    | 'score_update'
    | 'goal_scored'
    | 'card_issued'
    | 'clock_update'
    | 'period_ended'
    | 'period_started'
    | 'set_finished'
    | 'match_finished'
    | 'event_deleted';

export interface RealtimeMatchEventPayload {
    match_id: string;
    event: RealtimeMatchEventType;
    match: MatchPublicResponse | null;
}

// Estado do canal de uma partida como a tela mostra. 'crowded': o backend recusou o canal (limite por IP);
// a partida é consultada a cada 15 s. 'closed': sem canal (partida fora de andamento ou encerrada).
export type LiveChannelState = 'connecting' | 'open' | 'reconnecting' | 'failed' | 'crowded' | 'closed';

// 'sync': a partida mudou na consulta da reconexão. 'poll': mudou na consulta periódica da rede cheia.
export type LiveMatchChange = {
    event: RealtimeMatchEventType | 'sync' | 'poll';
    next: MatchPublicResponse;
    previous: MatchPublicResponse | undefined;
};

export type RealtimeConnectionStatus =
    | 'idle'
    | 'connecting'
    | 'open'
    | 'reconnecting'
    | 'closed'
    | 'error';
