import { useEffect, useRef, type ReactNode } from 'react';
import type { StyleProp, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { sourceOpacity } from './morph-geometry';
import { useMorph } from './morph-provider';

type MorphSourceProps = {
    id: string;
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
};

export function MorphSource({ id, children, style }: MorphSourceProps) {
    const ref = useRef<View>(null);
    const { register, activeId, progress } = useMorph();

    useEffect(() => register(id, ref), [id, register]);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: activeId.value === id ? sourceOpacity(progress.value) : 1,
    }));

    return (
        <Animated.View ref={ref} collapsable={false} style={[style, animatedStyle]}>
            {children}
        </Animated.View>
    );
}
