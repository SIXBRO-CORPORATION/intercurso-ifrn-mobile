import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { MatchSetResponse } from '@/types/match';
import { SETS_TABLE_CELL_PADDING, SETS_TABLE_POINTS_COLUMN, SetsTableRow } from './sets-table-row';


type SetsTableProps = {
    sets: MatchSetResponse[];
    team1Id: string | undefined;
    team1Initials: string;
    team2Initials: string;
    current: { number: number; team1: number; team2: number } | null;
};

export function SetsTable({ sets, team1Id, team1Initials, team2Initials, current }: SetsTableProps) {
    return (
        <View style={styles.table}>
            <View style={styles.row}>
                <Text variant="badge" color="textFaint" style={styles.label}>
                    SET
                </Text>
                <Text variant="badge" color="textFaint" style={styles.points}>
                    {team1Initials}
                </Text>
                <Text variant="badge" color="textFaint" style={styles.points}>
                    {team2Initials}
                </Text>
            </View>
            {sets.map((set) => (
                <SetsTableRow
                    key={set.set_number}
                    label={`${set.set_number}º`}
                    a={set.team1_points}
                    b={set.team2_points}
                    aWon={set.winner_team_id === team1Id}
                    bWon={set.winner_team_id !== team1Id}
                    now={false}
                />
            ))}
            {current && (
                <SetsTableRow label={`${current.number}º agora`} a={current.team1} b={current.team2} aWon={false} bWon={false} now />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    table: {
        marginTop: spacing.s20,
        marginHorizontal: spacing.screen,
        paddingVertical: spacing.s6,
        paddingHorizontal: spacing.s16,
        borderRadius: radius.r14,
        backgroundColor: colors.surface,
        gap: spacing.s2,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        flex: 1,
        paddingVertical: SETS_TABLE_CELL_PADDING,
    },
    points: {
        width: SETS_TABLE_POINTS_COLUMN,
        textAlign: 'right',
        paddingVertical: SETS_TABLE_CELL_PADDING,
    },
});
