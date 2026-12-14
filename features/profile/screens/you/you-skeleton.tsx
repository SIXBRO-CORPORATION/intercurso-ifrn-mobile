import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/ui';
import { sizes, spacing } from '@/theme';

const NAME = { width: 170, height: 14 };
const PLACE = { width: 120, height: 10 };

export function YouSkeleton() {
    return (
        <Skeleton.Group>
            <View style={styles.header}>
                <Skeleton.Circle size={sizes.avatarProfile} />
                <View style={styles.texts}>
                    <Skeleton.Bar width={NAME.width} height={NAME.height} />
                    <Skeleton.Bar width={PLACE.width} height={PLACE.height} />
                </View>
            </View>
        </Skeleton.Group>
    );
}

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        paddingTop: spacing.s10,
        paddingHorizontal: spacing.screen,
    },
    texts: {
        marginTop: spacing.s14,
        alignItems: 'center',
        gap: spacing.s8,
    },
});
