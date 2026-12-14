import { StyleSheet, View } from 'react-native';
import { IconButton, Text } from '@/components/ui';
import { sizes, spacing } from '@/theme';

export function YouTitle({ onSettings }: { onSettings?: () => void }) {
    return (
        <View style={styles.row}>
            <Text variant="title" accessibilityRole="header">
                Você
            </Text>
            {onSettings && (
                <IconButton icon="settings" size={sizes.icon} onPress={onSettings} accessibilityLabel="Ajustes da conta" />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        height: sizes.hit,
        marginTop: spacing.s8,
        paddingLeft: spacing.screen,
        paddingRight: spacing.s12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
});
