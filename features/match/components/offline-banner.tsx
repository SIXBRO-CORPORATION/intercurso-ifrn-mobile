import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { Icon, Text } from '@/components/ui';
import { colors, spacing } from '@/theme';
import { formatCampusTime } from '@/utils/campus-time';

const RECONNECTED_MS = 2000;
const BANNER_HEIGHT = 36;
const BANNER_ICON = 18;

type OfflineBannerProps = {
    offline: boolean;
    // Momento dos dados que estão na tela (dataUpdatedAt do React Query).
    updatedAt: number;
};

// Sem rede: diz de quando são os dados. Quando a rede volta, mostra "Atualizado agora" por 2 s e some.
export function OfflineBanner({ offline, updatedAt }: OfflineBannerProps) {
    const [reconnected, setReconnected] = useState(false);
    const [wasOffline, setWasOffline] = useState(offline);

    useEffect(() => {
        if (offline) {
            setWasOffline(true);
            return;
        }
        if (!wasOffline) return;
        setWasOffline(false);
        setReconnected(true);
        const timer = setTimeout(() => setReconnected(false), RECONNECTED_MS);
        return () => clearTimeout(timer);
    }, [offline, wasOffline]);

    if (!offline && !reconnected) return null;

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
