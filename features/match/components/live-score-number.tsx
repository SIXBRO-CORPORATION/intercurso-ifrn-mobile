import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { Text } from '@/components/ui';
import { motion } from '@/theme';

const BUMP_SCALE = 1.22;
const BUMP_MS = 260;

type LiveScoreNumberProps = {
    value: number;
    // Gol deste lado: o número cresce e fica verde enquanto durar (700 ms, controlado por quem chama).
    bumped: boolean;
    dimmed?: boolean;
};

export function LiveScoreNumber({ value, bumped, dimmed = false }: LiveScoreNumberProps) {
    const reducedMotion = useReducedMotion();
    const scale = useSharedValue(1);

    useEffect(() => {
        if (reducedMotion) return;
        scale.value = withTiming(bumped ? BUMP_SCALE : 1, { duration: BUMP_MS, easing: motion.easing.standard });
    }, [bumped, reducedMotion, scale]);

    const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

    return (
        <Animated.View style={style}>
            <Text variant="scoreLive" color={bumped ? 'live' : dimmed ? 'textMuted' : 'text'}>
                {value}
            </Text>
        </Animated.View>
    );
}
