import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { colors, motion, type ColorToken } from '@/theme';

type ProgressBarProps = {
    // 0..1
    value: number;
    tone?: ColorToken;
    height?: number;
};

// Progresso coletivo (vagas, doações): a barra anda, não salta.
export function ProgressBar({ value, tone = 'live', height = 6 }: ProgressBarProps) {
    const progress = useSharedValue(clamp(value));

    useEffect(() => {
        progress.value = withTiming(clamp(value), { duration: motion.duration.morph, easing: motion.easing.standard });
    }, [value, progress]);

    const fillStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

    return (
        <View
            style={[styles.track, { height, borderRadius: height / 2 }]}
            accessibilityRole="progressbar"
            accessibilityValue={{ min: 0, max: 100, now: Math.round(clamp(value) * 100) }}
        >
            <Animated.View style={[styles.fill, { backgroundColor: colors[tone], borderRadius: height / 2 }, fillStyle]} />
        </View>
    );
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

const styles = StyleSheet.create({
    track: {
        width: '100%',
        backgroundColor: colors.field,
        overflow: 'hidden',
    },
    fill: {
        height: '100%',
    },
});
