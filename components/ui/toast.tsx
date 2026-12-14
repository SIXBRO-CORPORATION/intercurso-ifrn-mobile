import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeOut, useAnimatedStyle, useSharedValue, withTiming, SlideInDown } from 'react-native-reanimated';
import { colors, fontFamily, motion, radius, sizes, spacing, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Pressable } from './pressable';
import { Text } from './text';

export type ToastTone = 'success' | 'error' | 'info' | 'neutral';

type ToastProps = {
    message: string;
    tone: ToastTone;
    action?: { label: string; onPress: () => void };
    // Barra que esvazia: mostra quanto tempo ainda resta para desfazer.
    countdownMs?: number;
};

const toneIcon: Record<ToastTone, { icon: IconName; color: ColorToken } | null> = {
    success: { icon: 'check_circle', color: 'live' },
    error: { icon: 'error', color: 'danger' },
    info: { icon: 'info', color: 'textMuted' },
    neutral: null,
};

export function Toast({ message, tone, action, countdownMs }: ToastProps) {
    const glyph = toneIcon[tone];

    return (
        <Animated.View
            entering={SlideInDown.duration(motion.duration.base).easing(motion.easing.standard)}
            exiting={FadeOut.duration(motion.duration.fast)}
            style={styles.toast}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
        >
            {glyph && <Icon name={glyph.icon} size={sizes.iconSmall} color={colors[glyph.color]} filled />}
            <Text variant="callout" numberOfLines={2} style={styles.message}>
                {message}
            </Text>
            {action && (
                <Pressable onPress={action.onPress} haptic="press" accessibilityLabel={action.label} style={styles.action}>
                    <Text variant="callout" color="onLight" style={styles.actionLabel}>
                        {action.label}
                    </Text>
                </Pressable>
            )}
            {countdownMs !== undefined && <Countdown durationMs={countdownMs} />}
        </Animated.View>
    );
}

function Countdown({ durationMs }: { durationMs: number }) {
    const remaining = useSharedValue(1);

    useEffect(() => {
        remaining.value = withTiming(0, { duration: durationMs, easing: motion.easing.linear });
    }, [durationMs, remaining]);

    const style = useAnimatedStyle(() => ({ width: `${remaining.value * 100}%` }));

    return (
        <View style={styles.countdownTrack} pointerEvents="none">
            <Animated.View style={[styles.countdownFill, style]} />
        </View>
    );
}

const styles = StyleSheet.create({
    toast: {
        minHeight: sizes.toast,
        borderRadius: radius.r24,
        backgroundColor: colors.toast,
        paddingLeft: spacing.s18,
        paddingRight: spacing.s12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s12,
        overflow: 'hidden',
        shadowColor: colors.shadow,
        shadowOpacity: 0.4,
        shadowRadius: 15,
        shadowOffset: { width: 0, height: 10 },
        elevation: 12,
    },
    message: {
        flex: 1,
        paddingVertical: spacing.s12,
    },
    action: {
        height: 40,
        paddingHorizontal: spacing.s14,
        borderRadius: radius.r20,
        backgroundColor: colors.text,
        justifyContent: 'center',
    },
    actionLabel: {
        fontFamily: fontFamily.extrabold,
    },
    countdownTrack: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 2,
    },
    countdownFill: {
        height: '100%',
        backgroundColor: colors.textFaint,
    },
});
