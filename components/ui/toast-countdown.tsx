import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { colors, motion } from '@/theme';

const TRACK_HEIGHT = 2;

export function ToastCountdown({ durationMs }: { durationMs: number }) {
    const remaining = useSharedValue(1);

    useEffect(() => {
        remaining.value = withTiming(0, { duration: durationMs, easing: motion.easing.linear });
    }, [durationMs, remaining]);

    const style = useAnimatedStyle(() => ({ width: `${remaining.value * 100}%` }));

    return (
        <View style={styles.track} pointerEvents="none">
            <Animated.View style={[styles.fill, style]} />
        </View>
    );
}

const styles = StyleSheet.create({
    track: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: TRACK_HEIGHT,
    },
    fill: {
        height: '100%',
        backgroundColor: colors.textFaint,
    },
});
