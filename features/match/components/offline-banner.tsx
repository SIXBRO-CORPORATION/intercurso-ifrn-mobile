import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Icon, Text } from '@/components/ui';
import { colors, spacing } from '@/theme';
import { formatCampusTime } from '@/utils/campus-time';
import type { ConnectionNotice } from '../hooks/use-connection-notice';

const BANNER_HEIGHT = 36;
const BANNER_ICON = 18;

type OfflineBannerProps = {
    notice: ConnectionNotice;
    // Momento dos dados que estão na tela (dataUpdatedAt do React Query).
    updatedAt: number;
};

// Sem rede: diz de quando são os dados. Depois de reconectar ou atualizar: "Atualizado agora" por 2 s.
export function OfflineBanner({ notice, updatedAt }: OfflineBannerProps) {
    if (!notice) return null;
    const offline = notice === 'offline';

    return (
        <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.banner} accessibilityLiveRegion="polite">
            <Icon name={offline ? 'wifi_off' : 'check'} size={BANNER_ICON} color={offline ? colors.textMuted : colors.live} />
            <Text variant="subtitle" style={styles.label}>
                {offline ? 'Sem conexão' : 'Atualizado agora'}
            </Text>
            {offline && updatedAt > 0 ? (
                <Text variant="subtitle" color="textMuted">
                    dados das {formatCampusTime(new Date(updatedAt).toISOString())}
                </Text>
            ) : null}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    banner: {
        marginTop: spacing.s12,
        marginHorizontal: spacing.screen,
        height: BANNER_HEIGHT,
        borderRadius: BANNER_HEIGHT / 2,
        paddingHorizontal: spacing.s14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s8,
        backgroundColor: colors.field,
    },
    label: {
        flex: 1,
    },
});
