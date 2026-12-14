import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { EventType } from '@/types/enums';
import type { MatchPublicResponse } from '@/types/match';
import { matchMinute } from '../../match-labels';

const SHOWN: ReadonlySet<EventType> = new Set<EventType>(['GOAL', 'CARD_YELLOW', 'CARD_RED']);
const MINUTE_COLUMN = 44;
const ICON_COLUMN = 24;
const GOAL_ICON = 18;
const CARD = { width: 10, height: 14 };

// Lances de jogos com gols: gols e cartões, do mais recente para o mais antigo. Sem gols, diz isso.
export function GoalsSection({ match }: { match: MatchPublicResponse }) {
    const teams = new Map<string | null | undefined, string | undefined>([
        [match.team1?.team_id, match.team1?.name],
        [match.team2?.team_id, match.team2?.name],
    ]);
    const players = new Map([...match.team1_players, ...match.team2_players].map((player) => [player.user_id, player.name]));
    const events = match.timeline
        .filter((event) => SHOWN.has(event.event_type))
        .sort((a, b) => b.clock_seconds - a.clock_seconds);
    const hasGoals = events.some((event) => event.event_type === 'GOAL');

    return (
        <View style={styles.section}>
            <Text variant="section" style={styles.title}>
                Lances
            </Text>
            {!hasGoals && (
                <Text variant="bodyRegular" color="textMuted">
                    Sem gols
                </Text>
            )}
            {events.map((event, index) => (
                <View key={event.event_id} style={[styles.row, index > 0 && styles.divider]}>
                    <Text variant="subtitleStrong" color="textMuted" tabular style={styles.minute}>
                        {matchMinute(event.clock_seconds)}
                    </Text>
                    <View style={styles.icon}>
                        {event.event_type === 'GOAL' ? (
                            <Icon name="sports_soccer" size={GOAL_ICON} />
                        ) : (
                            <View style={[styles.card, event.event_type === 'CARD_RED' ? styles.red : styles.yellow]} />
                        )}
                    </View>
                    <View style={styles.text}>
                        <Text variant="body" numberOfLines={1}>
                            {(event.player_id && players.get(event.player_id)) ?? 'Jogador'}
                        </Text>
                        <Text variant="caption" color="textFaint" numberOfLines={1}>
                            {teams.get(event.team_id) ?? ''}
                        </Text>
                    </View>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    section: {
        paddingTop: spacing.s32,
        paddingHorizontal: spacing.screen,
        gap: spacing.s4,
    },
    title: {
        marginBottom: spacing.s6,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s8,
        paddingVertical: spacing.s10,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.hairline,
    },
    minute: {
        width: MINUTE_COLUMN,
    },
    icon: {
        width: ICON_COLUMN,
        alignItems: 'center',
    },
    card: {
        width: CARD.width,
        height: CARD.height,
        borderRadius: radius.r2,
    },
    yellow: {
        backgroundColor: colors.cardYellow,
    },
    red: {
        backgroundColor: colors.danger,
    },
    text: {
        flex: 1,
    },
});
