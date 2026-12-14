import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

// Marca na lista de Jogos onde o dia está agora: o que vem antes já aconteceu ou está rolando.
export function NowDivider() {
    return (
        <View style={styles.row} accessibilityRole="text" accessibilityLabel="Agora">
            <Text variant="badge" color="live">
                AGORA
            </Text>
            <View style={styles.line} />
        </View>
    );
}

const LINE_OPACITY = 0.5;

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s8,
        paddingVertical: spacing.s2,
        paddingHorizontal: spacing.screen,
    },
    line: {
        flex: 1,
        height: StyleSheet.hairlineWidth,
        backgroundColor: colors.live,
        opacity: LINE_OPACITY,
    },
});
