import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { TeamMark } from '@/features/match';
import { colors, spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';

// "3 x 1 na final", vôlei "2 sets a 1", decidida nos pênaltis "2 x 2 (4 x 3 nos pênaltis)".
function finalResult(final: MatchListItemResponse, winnerIsTeam1: boolean): string {
    const [winner, loser] = winnerIsTeam1 ? [final.team1, final.team2] : [final.team2, final.team1];
    if (!winner || !loser) return '';
    if (winner.sets_won != null && loser.sets_won != null) return `${winner.sets_won} sets a ${loser.sets_won}`;
    const score = `${winner.score} x ${loser.score} na final`;
    if (winner.penalty_score != null && loser.penalty_score != null && winner.score === loser.score) {
        return `${score} (${winner.penalty_score} x ${loser.penalty_score} nos pênaltis)`;
    }
    return score;
}

type ChampionRowProps = {
    final: MatchListItemResponse;
    divider: boolean;
};

export function ChampionRow({ final, divider }: ChampionRowProps) {
    const winnerIsTeam1 = final.winner_id === final.team1?.team_id;
    const champion = winnerIsTeam1 ? final.team1 : final.team2;
    if (!champion) return null;

    return (
        <View style={[styles.row, divider && styles.divider]}>
            <TeamMark name={champion.name} size="medium" />
            <View style={styles.text}>
                <Text variant="bodyStrong" numberOfLines={1}>
                    {champion.name}
                </Text>
                <Text variant="caption" color="textFaint" numberOfLines={1}>
                    {[final.modality_name, finalResult(final, winnerIsTeam1)].filter(Boolean).join(', ')}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s12,
        paddingVertical: spacing.s12,
        paddingHorizontal: spacing.screen,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.hairline,
    },
    text: {
        flex: 1,
    },
});
