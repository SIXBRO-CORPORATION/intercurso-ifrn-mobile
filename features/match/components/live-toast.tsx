import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, Text } from '@/components/ui';
import { colors, motion, radius, sizes, spacing } from '@/theme';
import type { LiveToastData } from '../hooks/use-live-match';

const TOAST_ICON = 18;
const HIDDEN_OFFSET = -110;
const ENTER_MS = 380;
// No protótipo o aviso fica 4 dp abaixo da barra de status, por cima da barra da partida.
const TOP_GAP = 4;
const SHADOW_OPACITY = 0.4;
const SHADOW_RADIUS = 24;
const SHADOW_OFFSET = 8;
// Acima do conteúdo rolável e do botão fixo de compartilhar.
const TOAST_LAYER = 5;

// Aviso da partida ao vivo: desce do topo (gol em verde, correção e reconexão em cinza).
export function LiveToast({ data }: { data: LiveToastData | null }) {
    const insets = useSafeAreaInsets();
    const reducedMotion = useReducedMotion();
    const [shown, setShown] = useState<LiveToastData | null>(data);
    const offset = useSharedValue(HIDDEN_OFFSET);

    useEffect(() => {
        if (data) setShown(data);
        offset.value = withTiming(data ? 0 : HIDDEN_OFFSET, {
            duration: reducedMotion ? 0 : ENTER_MS,
            easing: motion.easing.standard,
        });
    }, [data, offset, reducedMotion]);

    const style = useAnimatedStyle(() => ({ transform: [{ translateY: offset.value }] }));

    if (!shown) return null;
    const color = shown.tone === 'live' ? 'onLive' : shown.tone === 'light' ? 'onLight' : 'text';

    return (
        <Animated.View
            pointerEvents="none"
            accessibilityLiveRegion="polite"
            style={[styles.toast, { top: insets.top + TOP_GAP }, styles[shown.tone], style]}
        >
            {shown.icon ? <Icon name={shown.icon} size={TOAST_ICON} color={colors[color]} /> : null}
            {shown.title ? (
                <Text variant="toastTitle" color={color}>
                    {shown.title}
                </Text>
            ) : null}
            <Text variant="toastText" color={color} numberOfLines={1} style={styles.text}>
                {shown.text}
            </Text>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    toast: {
        position: 'absolute',
        alignSelf: 'center',
        maxWidth: '90%',
        height: sizes.liveToast,
        paddingHorizontal: spacing.s16,
        borderRadius: radius.pill,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s8,
        shadowColor: colors.goat,
        shadowOpacity: SHADOW_OPACITY,
        shadowRadius: SHADOW_RADIUS,
        shadowOffset: { width: 0, height: SHADOW_OFFSET },
        elevation: SHADOW_OFFSET,
        zIndex: TOAST_LAYER,
    },
    text: {
        flexShrink: 1,
    },
    live: {
        backgroundColor: colors.live,
    },
    neutral: {
        backgroundColor: colors.toast,
    },
    light: {
        backgroundColor: colors.text,
    },
});
