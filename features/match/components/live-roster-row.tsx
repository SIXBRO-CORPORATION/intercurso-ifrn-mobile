import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { PlayerLiveStats } from '../live-roster-stats';

const GOAL_ICON = 17;
const CARD = { width: 10, height: 14 };
const CAPTAIN_PADDING = 5;
const ROW_PADDING = 11;
const GOAL_GAP = 3;

type LiveRosterRowProps = {
    name: string;
    captain: boolean;
    stats: PlayerLiveStats | undefined;
    divider: boolean;
};

// Jogador com o que fez na partida ao lado do nome. Expulso continua na lista, em cinza.
export function LiveRosterRow({ name, captain, stats, divider }: LiveRosterRowProps) {
    const expelled = stats?.expelled ?? false;
    return (
        <View style={[styles.row, divider && styles.divider]}>
            <Text variant={expelled ? 'bodyMedium' : 'body'} color={expelled ? 'textMuted' : 'text'} numberOfLines={1} style={styles.name}>
                {name}
            </Text>
            {captain && (
                <View style={styles.captain} accessibilityLabel="Capitã ou capitão">
                    <Text variant="badge" color="onLight">
                        C
                    </Text>
                </View>
            )}
            {stats && stats.goals > 0 && (
                <View style={styles.goals} accessibilityLabel={`${stats.goals} ${stats.goals > 1 ? 'gols' : 'gol'}`}>
                    <Icon name="sports_soccer" size={GOAL_ICON} />
                    <Text variant="subtitleStrong" tabular>
                        {stats.goals}
                    </Text>
                </View>
            )}
            {expelled ? (
                <Text variant="caption" color="textFaint">
                    Expulso
                </Text>
            ) : stats?.card === 'YELLOW' ? (
                <View style={[styles.card, styles.yellow]} accessibilityLabel="Cartão amarelo" />
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s10,
        paddingVertical: ROW_PADDING,
        paddingHorizontal: spacing.screen,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.hairline,
    },
    name: {
        flex: 1,
    },
    captain: {
        paddingHorizontal: CAPTAIN_PADDING,
        borderRadius: radius.r4,
        backgroundColor: colors.textSoft,
    },
    goals: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: GOAL_GAP,
    },
    card: {
        width: CARD.width,
        height: CARD.height,
        borderRadius: radius.r2,
    },
    yellow: {
        backgroundColor: colors.cardYellow,
    },
});
