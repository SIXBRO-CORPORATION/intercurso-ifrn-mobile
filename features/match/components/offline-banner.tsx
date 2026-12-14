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
    updatedAt: number;
    /** Rendered in a screen overlay: drops the in-flow margin and lifts off the content. */
    floating?: boolean;
};

export function OfflineBanner({ notice, updatedAt, floating = false }: OfflineBannerProps) {
    if (!notice) return null;
    const offline = notice === 'offline';

    return (
        <Animated.View entering={FadeIn} exiting={FadeOut} style={[styles.banner, floating && styles.floating]} accessibilityLiveRegion="polite">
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
    floating: {
        marginTop: spacing.s8,
        backgroundColor: colors.raised,
    },
    label: {
        flex: 1,
    },
});
