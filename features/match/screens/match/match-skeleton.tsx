import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/ui';
import { sizes, spacing } from '@/theme';

const FACTS_HEIGHT = 104;
const SECTION_BAR = { width: 80, height: 14 };
const ROSTER_WIDTHS = [200, 170, 190];

// Só local, formato e elencos esperam o GET: o topo veio junto com a linha tocada.
export function MatchSkeleton() {
    return (
        <Skeleton.Group>
            <View style={styles.facts}>
                <Skeleton.Block height={FACTS_HEIGHT} />
            </View>
            <View style={styles.action}>
                <Skeleton.Block height={sizes.buttonSecondary} borderRadius={sizes.buttonSecondary / 2} />
            </View>
            <View style={styles.rosters}>
                <Skeleton.Bar width={SECTION_BAR.width} height={SECTION_BAR.height} />
                {ROSTER_WIDTHS.map((width) => (
                    <Skeleton.Bar key={width} width={width} />
                ))}
            </View>
        </Skeleton.Group>
    );
}

const styles = StyleSheet.create({
    facts: {
        marginTop: spacing.s32,
        marginHorizontal: spacing.screen,
    },
    action: {
        marginTop: spacing.s12,
        marginHorizontal: spacing.screen,
    },
    rosters: {
        paddingTop: spacing.s32,
        paddingHorizontal: spacing.screen,
        gap: spacing.s14,
    },
});
