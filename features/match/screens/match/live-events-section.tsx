import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';
import type { MatchPublicResponse, MatchTimelineEventResponse } from '@/types/match';
import { LiveTimelineRow } from '../../components/live-timeline-row';
import { TimelineHeader } from '../../components/timeline-header';
import { timelineItems } from '../../live-events-rows';
import { withRunningScore } from '../../live-timeline';

const DEFAULT_PERIODS = 2;

type LiveEventsSectionProps = {
    match: MatchPublicResponse;
    annulled: MatchTimelineEventResponse[];
    flashId: string | null;
};

// 2.1 Lances: gols e cartões chegando, o mais novo em cima. Anulado fica riscado no lugar.
export function LiveEventsSection({ match, annulled, flashId }: LiveEventsSectionProps) {
    const players = new Map([...match.team1_players, ...match.team2_players].map((player) => [player.user_id, player.name]));
    const events = withRunningScore(match.timeline, annulled, match.team1?.team_id);
    const numPeriods = match.modality_configuration?.num_periods ?? DEFAULT_PERIODS;
    const items = timelineItems(events, match.status === 'FINISHED', numPeriods);

    if (items.length === 0) {
        return (
            <Text variant="bodyRegular" color="textMuted" align="center" style={styles.empty}>
                Nenhum lance ainda
            </Text>
        );
    }

    return (
        <View style={styles.list}>
            {items.map((item) =>
                item.kind === 'header' ? (
                    <TimelineHeader key={item.key} label={item.label} />
                ) : (
                    <LiveTimelineRow
                        key={item.key}
                        event={item.event}
                        side={item.event.team_id === match.team1?.team_id ? 'left' : 'right'}
                        flash={item.event.event_id === flashId}
                        playerName={(item.event.player_id && players.get(item.event.player_id)) || 'Jogador'}
                    />
                )
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    list: {
        paddingTop: spacing.s8,
    },
    empty: {
        paddingTop: spacing.s24,
        paddingHorizontal: spacing.screen,
    },
});
