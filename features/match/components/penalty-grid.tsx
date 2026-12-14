import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { MatchPenaltyShootoutKickResponse } from '@/types/match';
import { PenaltyKicks } from './penalty-kicks';

const REGULATION_KICKS = 5;

type PenaltyGridProps = {
    team1: MatchPenaltyShootoutKickResponse[];
    team2: MatchPenaltyShootoutKickResponse[];
    team1Initials: string;
    team2Initials: string;
    next: 1 | 2 | null;
    tension: string | null;
};

export function PenaltyGrid({ team1, team2, team1Initials, team2Initials, next, tension }: PenaltyGridProps) {
    const columns = Math.max(REGULATION_KICKS, team1.length + (next === 1 ? 1 : 0), team2.length + (next === 2 ? 1 : 0));
    return (
        <View style={styles.card}>
            <PenaltyKicks label={team1Initials} kicks={team1} columns={columns} nextHere={next === 1} />
            <PenaltyKicks label={team2Initials} kicks={team2} columns={columns} nextHere={next === 2} />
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
});
