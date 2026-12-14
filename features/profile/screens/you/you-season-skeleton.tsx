import { StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/ui';
import { spacing } from '@/theme';

const CARD_HEIGHT = 72;

export function YouSeasonSkeleton() {
    return (
        <Skeleton.Group>
            <View style={styles.card}>
                <Skeleton.Block height={CARD_HEIGHT} />
            </View>
        </Skeleton.Group>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: spacing.s22,
        marginHorizontal: spacing.screen,
    },
});
