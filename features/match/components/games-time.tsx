import { Text } from '@/components/ui';
import type { MatchListItemResponse } from '@/types/match-list';
import { formatCampusTime } from '@/utils/campus-time';
import { useLiveClock } from '../hooks/use-live-clock';
import { matchMinute } from '../match-labels';

export function GamesTime({ match, offline }: { match: MatchListItemResponse; offline: boolean }) {
    const clock = useLiveClock(match.clock_seconds, !offline && match.status === 'IN_PROGRESS' && match.clock_running);
    const label =
        match.status === 'FINISHED'
            ? 'Fim'
            : match.status === 'IN_PROGRESS'
              ? matchMinute(clock)
              : match.scheduled_date
                ? formatCampusTime(match.scheduled_date)
                : '--:--';
    const color = match.status === 'FINISHED' ? 'textFaint' : match.status === 'IN_PROGRESS' ? (offline ? 'textMuted' : 'live') : 'text';

    return (
        <>
            <Text variant="rowTime" color={color}>
                {label}
            </Text>
            {match.modality_name ? (
                <Text variant="meta" color="textFaint" numberOfLines={1}>
                    {match.modality_name}
                </Text>
            ) : null}
        </>
    );
}
