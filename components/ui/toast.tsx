import { StyleSheet } from 'react-native';
import Animated, { FadeOut, SlideInDown } from 'react-native-reanimated';
import { colors, fontFamily, motion, radius, sizes, spacing, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { ToastCountdown } from './toast-countdown';
import { Pressable } from './pressable';
import { Text } from './text';

export type ToastTone = 'success' | 'error' | 'info' | 'neutral';

type ToastProps = {
    message: string;
    tone: ToastTone;
    action?: { label: string; onPress: () => void };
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
            {countdownMs !== undefined && <ToastCountdown durationMs={countdownMs} />}
        </Animated.View>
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
});
