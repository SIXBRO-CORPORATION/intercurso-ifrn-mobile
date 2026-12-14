import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';

export const SETS_TABLE_POINTS_COLUMN = 44;
export const SETS_TABLE_CELL_PADDING = 6;

type SetsTableRowProps = {
    label: string;
    a: number;
    b: number;
    aWon: boolean;
    bWon: boolean;
    now: boolean;
};

export function SetsTableRow({ label, a, b, aWon, bWon, now }: SetsTableRowProps) {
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

const styles = StyleSheet.create({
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
