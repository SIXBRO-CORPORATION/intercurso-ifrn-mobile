import { StyleSheet } from 'react-native';
import { Icon, Pressable, Text } from '@/components/ui';
import { colors, radius, sizes, spacing } from '@/theme';

const WIFI_ICON = 18;
const REFRESH_ICON = 20;

// 2.x Reconexão falhou: depois de ~30 s sem canal. O toque tenta de novo na hora; sozinho, continua tentando.
export function LiveFailedBanner({ onRetry }: { onRetry: () => void }) {
    return (
        <Pressable onPress={onRetry} accessibilityRole="button" style={styles.banner}>
            <Icon name="wifi_off" size={WIFI_ICON} color={colors.textMuted} />
            <Text variant="callout" style={styles.text}>
                Sem conexão. Toque para recarregar
            </Text>
            <Icon name="refresh" size={REFRESH_ICON} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    banner: {
        marginTop: spacing.s4,
        marginHorizontal: spacing.screen,
        marginBottom: spacing.s10,
        height: sizes.hit,
        borderRadius: radius.pill,
        backgroundColor: colors.field,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s10,
        paddingHorizontal: spacing.s16,
    },
    text: {
        flex: 1,
    },
});
