import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { isLoser } from '../match-labels';

// Vôlei conta sets; o resto, o placar corrido.
function displayScore(team: MatchListItemResponse['team1']): string {
    if (!team) return '';
    return String(team.sets_won ?? team.score);
}

export function MatchRowScores({ match, offline = false }: { match: MatchListItemResponse; offline?: boolean }) {
    const live = match.status === 'IN_PROGRESS' && !offline;
    const colorOf = (teamId: string | undefined) =>
        live ? 'live' : isLoser(match.winner_id, teamId) ? 'textMuted' : 'text';

    return (
        <View style={styles.scores}>
            <Text variant="bodyStrong" tabular color={colorOf(match.team1?.team_id)}>
                {displayScore(match.team1)}
            </Text>
            <Text variant="bodyStrong" tabular color={colorOf(match.team2?.team_id)}>
                {displayScore(match.team2)}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    scores: {
        alignItems: 'flex-end',
        gap: spacing.s4,
    },
});
