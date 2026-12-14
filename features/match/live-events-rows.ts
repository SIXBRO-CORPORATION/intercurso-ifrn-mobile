import type { EventType } from '@/types/enums';
import type { LiveEvent } from './live-timeline';

export type TimelineItem = { kind: 'header'; key: string; label: string } | { kind: 'event'; key: string; event: LiveEvent };

const SHOWN: ReadonlySet<EventType> = new Set<EventType>([
    'GOAL',
    'CARD_YELLOW',
    'CARD_RED',
    'EXPULSION',
    'PENALTY_GOAL',
    'PENALTY_MISS',
]);
const PENALTY: ReadonlySet<EventType> = new Set<EventType>(['PENALTY_GOAL', 'PENALTY_MISS']);

// Linha do tempo de jogo com gols, mais novo em cima: "Fim de jogo" no topo, um marco por tempo a partir do 2º
// ("Pênaltis" na disputa) e "Intervalo, 1 x 1" onde o tempo anterior terminou.
// O fim do último tempo não é intervalo: ali vem o apito final ou os pênaltis.
export function timelineItems(events: LiveEvent[], finished: boolean, numPeriods: number): TimelineItem[] {
    const items: TimelineItem[] = [];
    if (finished) items.push({ kind: 'header', key: 'end', label: 'Fim de jogo' });

    const byPeriod = new Map<number, LiveEvent[]>();
    for (const event of events) byPeriod.set(event.period, [...(byPeriod.get(event.period) ?? []), event]);
    const periods = [...byPeriod.keys()].sort((a, b) => b - a);

    for (const period of periods) {
        const group = [...(byPeriod.get(period) ?? [])].reverse();
        const shown = group.filter((event) => SHOWN.has(event.event_type));
        if (period >= 2 && shown.length > 0) {
            const penalties = shown.some((event) => PENALTY.has(event.event_type));
            items.push({ kind: 'header', key: `p${period}`, label: penalties ? 'Pênaltis' : `${period}º tempo` });
        }
        for (const event of group) {
            if (event.event_type === 'PERIOD_END' && !event.annulled && event.period < numPeriods) {
                items.push({ kind: 'header', key: event.event_id, label: `Intervalo, ${event.after}` });
            } else if (SHOWN.has(event.event_type)) {
                items.push({ kind: 'event', key: event.event_id, event });
            }
        }
    }
    return items;
}
