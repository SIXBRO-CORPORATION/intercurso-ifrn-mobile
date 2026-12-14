import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/ui';
import { sizes, spacing } from '@/theme';

const TIME_BAR = 40;
const META_BAR = { width: 34, height: 9 };
const SCORE_BAR = 12;
const ROWS = [
    [150, 120],
    [130, 160],
    [140, 110],
    [120, 150],
    [160, 130],
];

// Trocar de dia refaz só isto: faixa e filtros continuam de verdade em cima.
export function GamesSkeleton() {
    return (
        <Skeleton.Group>
            {ROWS.map(([first, second]) => (
                <View key={first} style={styles.row}>
                    <View style={styles.time}>
                        <Skeleton.Stack gap={spacing.s6}>
                            <Skeleton.Bar width={TIME_BAR} />
                            <Skeleton.Bar width={META_BAR.width} height={META_BAR.height} />
                        </Skeleton.Stack>
                    </View>
                    <View style={styles.teams}>
                        <Skeleton.Stack gap={spacing.s10}>
                            <Skeleton.Bar width={first} />
                            <Skeleton.Bar width={second} />
                        </Skeleton.Stack>
                    </View>
                    <Skeleton.Bar width={SCORE_BAR} />
                </View>
            ))}
        </Skeleton.Group>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        gap: spacing.s12,
        paddingVertical: spacing.s14,
        paddingHorizontal: spacing.screen,
    },
    time: {
        width: sizes.rowTimeColumn,
    },
    teams: {
        flex: 1,
    },
});
