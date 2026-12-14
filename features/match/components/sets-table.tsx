import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { MatchSetResponse } from '@/types/match';

const POINTS_COLUMN = 44;
const CELL_PADDING = 6;

type SetsTableProps = {
    sets: MatchSetResponse[];
    team1Id: string | undefined;
    team1Initials: string;
    team2Initials: string;
    // Set em andamento, em verde. Ausente quando o jogo acabou.
    current: { number: number; team1: number; team2: number } | null;
};

function Row({ label, a, b, aWon, bWon, now }: { label: string; a: number; b: number; aWon: boolean; bWon: boolean; now: boolean }) {
    return (
        <View style={styles.row}>
            <Text variant={now ? 'callout' : 'calloutRegular'} color={now ? 'live' : 'text'} style={styles.label}>
                {label}
            </Text>
            <Text variant={now || aWon ? 'calloutStrong' : 'calloutRegular'} color={now ? 'live' : aWon ? 'text' : 'textMuted'} tabular style={styles.points}>
                {a}
            </Text>
            <Text variant={now || bWon ? 'calloutStrong' : 'calloutRegular'} color={now ? 'live' : bWon ? 'text' : 'textMuted'} tabular style={styles.points}>
                {b}
            </Text>
        </View>
    );
}

// Placar de cada set do vôlei, com o set em andamento por último.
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
                <Row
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
                <Row label={`${current.number}º agora`} a={current.team1} b={current.team2} aWon={false} bWon={false} now />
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
        paddingVertical: CELL_PADDING,
    },
    points: {
        width: POINTS_COLUMN,
        textAlign: 'right',
        paddingVertical: CELL_PADDING,
    },
});
