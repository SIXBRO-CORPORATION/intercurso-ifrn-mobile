import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/ui';
import { sizes, spacing } from '@/theme';

const NAME = { width: 170, height: 14 };
const PLACE = { width: 120, height: 10 };

export function YouSkeleton() {
    return (
        <Skeleton.Group>
            <View style={styles.row}>
                <Skeleton.Circle size={sizes.avatarLarge} />
                <View style={styles.texts}>
                    <Skeleton.Bar width={NAME.width} height={NAME.height} />
                    <Skeleton.Bar width={PLACE.width} height={PLACE.height} />
                </View>
            </View>
        </Skeleton.Group>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s14,
        paddingTop: spacing.s24,
        paddingHorizontal: spacing.screen,
    },
    texts: {
        gap: spacing.s8,
    },
});
