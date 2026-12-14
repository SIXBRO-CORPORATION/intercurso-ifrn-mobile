import { useContext } from 'react';
import type { DimensionValue } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { SkeletonPulseContext } from './skeleton-pulse';

type SkeletonShapeProps = {
    width?: DimensionValue;
    height: number;
    borderRadius: number;
    color: string;
};

export function SkeletonShape({ width, height, borderRadius, color }: SkeletonShapeProps) {
    const pulse = useContext(SkeletonPulseContext);
    const animatedStyle = useAnimatedStyle(() => ({ opacity: pulse ? pulse.value : 1 }));

    return <Animated.View style={[{ width, height, borderRadius, backgroundColor: color }, animatedStyle]} />;
}
