import type { MatchPublicResponse } from '@/types/match';
import { LiveTimelineRow } from '../../components/live-timeline-row';
import type { LiveEvent } from '../../live-timeline';

type VolleyPointRowProps = {
    event: LiveEvent;
    match: MatchPublicResponse;
    players: Map<string, string>;
    flashId: string | null;
};

export function VolleyPointRow({ event, match, players, flashId }: VolleyPointRowProps) {
    return (
        <LiveTimelineRow
            event={event}
            side={event.team_id === match.team1?.team_id ? 'left' : 'right'}
            flash={event.event_id === flashId}
            playerName={(event.player_id && players.get(event.player_id)) || 'Jogador'}
        />
    );
}
