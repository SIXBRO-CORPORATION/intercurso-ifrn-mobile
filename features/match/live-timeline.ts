import type { EventType } from '@/types/enums';
import type { MatchTimelineEventResponse } from '@/types/match';

// Um lance da linha do tempo com o que a tela precisa e o backend não manda pronto.
// after: placar logo depois do lance ("2 x 1"), só em gol, ponto e pênalti. period: tempo (futsal) ou set (vôlei).
export type LiveEvent = MatchTimelineEventResponse & {
    after: string | null;
    annulled: boolean;
    period: number;
};

const SCORING: ReadonlySet<EventType> = new Set<EventType>(['GOAL', 'POINT']);
const PENALTY: ReadonlySet<EventType> = new Set<EventType>(['PENALTY_GOAL', 'PENALTY_MISS']);
// O período/set só vira depois do evento que o fecha: o lance de fim ainda pertence a ele.
const CLOSES_PERIOD: ReadonlySet<EventType> = new Set<EventType>(['PERIOD_END', 'SET_END']);

function chronological(a: MatchTimelineEventResponse, b: MatchTimelineEventResponse): number {
    return a.clock_seconds - b.clock_seconds || (a.created_at ?? '').localeCompare(b.created_at ?? '');
}

export function newEvents(
    previous: MatchTimelineEventResponse[],
    next: MatchTimelineEventResponse[]
): MatchTimelineEventResponse[] {
    const known = new Set(previous.map((event) => event.event_id));
    return next.filter((event) => !known.has(event.event_id));
}

export function removedEvents(
    previous: MatchTimelineEventResponse[],
    next: MatchTimelineEventResponse[]
): MatchTimelineEventResponse[] {
    return newEvents(next, previous);
}

// Ordem cronológica com placar corrido. Anulados entram no lugar em que aconteceram, sem contar no placar.
// Placar de vôlei zera a cada set; o de pênaltis é separado do placar do jogo.
export function withRunningScore(
    timeline: MatchTimelineEventResponse[],
    annulled: MatchTimelineEventResponse[],
    team1Id: string | null | undefined
): LiveEvent[] {
    const annulledIds = new Set(annulled.map((event) => event.event_id));
    const all = [...timeline, ...annulled.filter((event) => !timeline.some((kept) => kept.event_id === event.event_id))];
    let period = 1;
    let score = [0, 0];
    const penalties = [0, 0];

    return all.sort(chronological).map((event) => {
        const isAnnulled = annulledIds.has(event.event_id);
        const side = event.team_id === team1Id ? 0 : 1;
        let after: string | null = null;

        if (SCORING.has(event.event_type)) {
            if (!isAnnulled) score[side] += 1;
            after = `${score[0]} x ${score[1]}`;
        } else if (PENALTY.has(event.event_type)) {
            if (!isAnnulled && event.event_type === 'PENALTY_GOAL') penalties[side] += 1;
            after = `${penalties[0]} x ${penalties[1]}`;
        }

        // Fim de tempo leva o placar do momento: vira o cabeçalho "Intervalo, 1 x 1".
        if (CLOSES_PERIOD.has(event.event_type)) after = `${score[0]} x ${score[1]}`;
        const live: LiveEvent = { ...event, after, annulled: isAnnulled, period };
        if (CLOSES_PERIOD.has(event.event_type) && !isAnnulled) {
            period += 1;
            if (event.event_type === 'SET_END') score = [0, 0];
        }
        return live;
    });
}

export type LivePause = 'interval' | 'paused' | null;

// Relógio parado logo depois de um fim de tempo é intervalo; parado no meio do tempo é pausa.
export function livePause(clockRunning: boolean, timeline: MatchTimelineEventResponse[]): LivePause {
    if (clockRunning) return null;
    const last = [...timeline].sort(chronological).pop();
    return last?.event_type === 'PERIOD_END' ? 'interval' : 'paused';
}
