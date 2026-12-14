import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { MatchPenaltyShootoutKickResponse } from '@/types/match';

const KICK = 22;
const MISS_ICON = 14;
const RING = 1.5;
const LABEL_COLUMN = 36;
const REGULATION_KICKS = 5;

type PenaltyGridProps = {
    team1: MatchPenaltyShootoutKickResponse[];
    team2: MatchPenaltyShootoutKickResponse[];
    team1Initials: string;
    team2Initials: string;
    next: 1 | 2 | null;
    tension: string | null;
};

function Kicks({ label, kicks, columns, nextHere }: { label: string; kicks: MatchPenaltyShootoutKickResponse[]; columns: number; nextHere: boolean }) {
    return (
        <View style={styles.row}>
            <Text variant="subtitleStrong" style={styles.label}>
                {label}
            </Text>
            {Array.from({ length: columns }, (_, index) => {
                const kick = kicks[index];
                if (kick?.result === 'GOAL') return <View key={index} style={[styles.kick, styles.goal]} />;
                if (kick) {
                    return (
                        <View key={index} style={[styles.kick, styles.ring]}>
                            <Icon name="close" size={MISS_ICON} color={colors.textFaint} />
                        </View>
                    );
                }
                const isNext = nextHere && index === kicks.length;
                return <View key={index} style={[styles.kick, isNext ? styles.next : styles.empty]} />;
            })}
        </View>
    );
}

// Disputa de pênaltis: uma linha por equipe, a próxima cobrança com contorno verde.
export function PenaltyGrid({ team1, team2, team1Initials, team2Initials, next, tension }: PenaltyGridProps) {
    const columns = Math.max(REGULATION_KICKS, team1.length + (next === 1 ? 1 : 0), team2.length + (next === 2 ? 1 : 0));
    return (
        <View style={styles.card}>
            <Kicks label={team1Initials} kicks={team1} columns={columns} nextHere={next === 1} />
            <Kicks label={team2Initials} kicks={team2} columns={columns} nextHere={next === 2} />
            {tension && (
                <Text variant="subtitle" color="live" accessibilityLiveRegion="polite">
                    {tension}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: spacing.s20,
        marginHorizontal: spacing.screen,
        paddingVertical: spacing.s14,
        paddingHorizontal: spacing.s16,
        borderRadius: radius.r14,
        backgroundColor: colors.surface,
        gap: spacing.s12,
    },
    row: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: spacing.s10,
    },
    label: {
        width: LABEL_COLUMN,
    },
    kick: {
        width: KICK,
        height: KICK,
        borderRadius: KICK / 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    goal: {
        backgroundColor: colors.text,
    },
    ring: {
        borderWidth: RING,
        borderColor: colors.textDisabled,
    },
    empty: {
        borderWidth: RING,
        borderColor: colors.raisedAlt,
    },
    next: {
        borderWidth: RING,
        borderColor: colors.live,
    },
});
