import type { CardType } from '@/types/enums';
import type { LiveEvent } from './live-timeline';

export type PlayerLiveStats = { goals: number; card: CardType | null; expelled: boolean };

// Gols, último cartão e expulsão de cada jogador, sem os lances anulados.
export function playerLiveStats(events: LiveEvent[]): Map<string, PlayerLiveStats> {
    const stats = new Map<string, PlayerLiveStats>();
    for (const event of events) {
        if (event.annulled || !event.player_id) continue;
        const current = stats.get(event.player_id) ?? { goals: 0, card: null, expelled: false };
        if (event.event_type === 'GOAL') current.goals += 1;
        if (event.event_type === 'CARD_YELLOW') current.card = 'YELLOW';
        if (event.event_type === 'CARD_RED') current.card = 'RED';
        if (event.event_type === 'CARD_RED' || event.event_type === 'EXPULSION') current.expelled = true;
        stats.set(event.player_id, current);
    }
    return stats;
}
