import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';

export function OfflineHint() {
    return (
        <View style={styles.hint} accessibilityLiveRegion="polite">
            <Icon name="wifi_off" size={sizes.iconTiny} color={colors.textSoft} />
            <Text variant="footnote" color="textSoft">
                Sem conexão. O botão volta sozinho.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    hint: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.s6,
        marginTop: spacing.s10,
    },
});
