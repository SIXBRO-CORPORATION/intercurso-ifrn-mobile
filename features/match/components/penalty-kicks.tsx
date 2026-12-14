import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@/components/ui';
import { colors, spacing } from '@/theme';
import type { MatchPenaltyShootoutKickResponse } from '@/types/match';

const KICK = 22;
const MISS_ICON = 14;
const RING = 1.5;
const LABEL_COLUMN = 36;

type PenaltyKicksProps = {
    label: string;
    kicks: MatchPenaltyShootoutKickResponse[];
    columns: number;
    nextHere: boolean;
};

export function PenaltyKicks({ label, kicks, columns, nextHere }: PenaltyKicksProps) {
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

const styles = StyleSheet.create({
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
