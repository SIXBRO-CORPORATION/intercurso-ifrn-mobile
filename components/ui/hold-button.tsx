import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { ReduceMotion, runOnJS, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { colors, haptics, motion, sizes, spacing, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Text } from './text';

type HoldTone = 'default' | 'live' | 'danger';

type HoldButtonProps = {
    label: string;
    icon?: IconName;
    onConfirm: () => void;
    holdMs?: number;
    tone?: HoldTone;
    disabled?: boolean;
};

const fillColor: Record<HoldTone, ColorToken> = {
    default: 'text',
    live: 'live',
    danger: 'danger',
};

export function HoldButton({
    label,
    icon,
    onConfirm,
    holdMs = motion.holdMs,
    tone = 'default',
    disabled = false,
}: HoldButtonProps) {
    const progress = useSharedValue(0);
    const [width, setWidth] = useState(0);
    const fill = fillColor[tone];
    const fgOnFill = tone === 'default' ? colors.onLight : colors.onLive;

    const gesture = Gesture.LongPress()
        .enabled(!disabled)
        .minDuration(holdMs)
        .maxDistance(40)
        .onBegin(() => {
            runOnJS(haptics.press)();
            progress.value = withTiming(1, {
                duration: holdMs,
                easing: motion.easing.linear,
                reduceMotion: ReduceMotion.Never,
            });
        })
        .onStart(() => {
            runOnJS(haptics.holdComplete)();
            runOnJS(onConfirm)();
        })
        .onFinalize((_event, success) => {
            const delay = success ? 600 : 0;
            progress.value = withDelay(delay, withTiming(0, { duration: motion.duration.base }));
        });

    const fillStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
    const overlayLabelStyle = useAnimatedStyle(() => ({ opacity: progress.value > 0.02 ? 1 : 0 }));

    return (
        <GestureDetector gesture={gesture}>
            <View
                style={[styles.base, disabled && styles.disabled]}
                accessible
                accessibilityRole="button"
                accessibilityLabel={label}
                accessibilityHint="Segure para confirmar"
                accessibilityActions={[{ name: 'activate' }]}
                accessibilityState={{ disabled }}
                onAccessibilityAction={() => {
                    if (!disabled) onConfirm();
                }}
                onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
            >
                <Animated.View style={[styles.fill, { backgroundColor: colors[fill] }, fillStyle]} />
                <Content label={label} icon={icon} color={colors.text} />
                <Animated.View style={[styles.clip, fillStyle, overlayLabelStyle]} pointerEvents="none">
                    <View style={[styles.overlayInner, { width }]}>
                        <Content label={label} icon={icon} color={fgOnFill} />
                    </View>
                </Animated.View>
            </View>
        </GestureDetector>
    );
}

function Content({ label, icon, color }: { label: string; icon?: IconName; color: string }) {
    return (
        <View style={styles.content}>
            {icon && <Icon name={icon} size={sizes.icon} color={color} filled />}
            <Text variant="buttonLarge" style={[styles.label, { color }]} numberOfLines={1}>
                {label}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    base: {
        height: sizes.holdButton,
        borderRadius: sizes.holdButton / 2,
        backgroundColor: colors.field,
        justifyContent: 'center',
        overflow: 'hidden',
    },
    disabled: {
        opacity: 0.4,
    },
    fill: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
    },
    clip: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        overflow: 'hidden',
    },
    overlayInner: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        justifyContent: 'center',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.s10,
        paddingHorizontal: spacing.s20,
        maxWidth: '100%',
    },
    label: {
        flexShrink: 1,
    },
});
