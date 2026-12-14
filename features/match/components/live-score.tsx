import { useEffect, useRef } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { Text } from '@/components/ui';
import { motion } from '@/theme';

const TICK_MS = 180;
const TICK_RISE = 6;

type LiveScoreProps = {
    value: number;
    onIncrease?: () => void;
};

// Gol via SSE: o número sobe com um tique de 180 ms em vez de só trocar.
export function LiveScore({ value, onIncrease }: LiveScoreProps) {
    const previous = useRef(value);
    const offset = useSharedValue(0);

    useEffect(() => {
        if (value > previous.current) {
            offset.value = withSequence(
                withTiming(TICK_RISE, { duration: 0 }),
                withTiming(0, { duration: TICK_MS, easing: motion.easing.standard })
            );
            onIncrease?.();
        }
        previous.current = value;
    }, [offset, onIncrease, value]);

    const style = useAnimatedStyle(() => ({
        transform: [{ translateY: offset.value }],
        opacity: 1 - offset.value / (TICK_RISE * 2),
    }));

    return (
        <Animated.View style={style}>
            <Text variant="scoreCard">{value}</Text>
        </Animated.View>
    );
}
