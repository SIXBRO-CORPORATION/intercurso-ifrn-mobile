import type { ReactNode } from 'react';
import { Pressable as NativePressable, type Insets, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { haptics, motion } from '@/theme';

const AnimatedPressable = Animated.createAnimatedComponent(NativePressable);

type PressableProps = {
    onPress?: () => void;
    onLongPress?: () => void;
    haptic?: 'press' | 'select' | 'none';
    // Escala de 0.97 ao tocar: a microrresposta que prova que o toque foi recebido.
    scale?: boolean;
    disabled?: boolean;
    hitSlop?: Insets | number;
    accessibilityLabel?: string;
    accessibilityRole?: 'button' | 'link' | 'tab' | 'checkbox' | 'radio';
    accessibilityState?: { selected?: boolean; disabled?: boolean; checked?: boolean; busy?: boolean };
    style?: StyleProp<ViewStyle>;
    children: ReactNode;
};

export function Pressable({
    onPress,
    onLongPress,
    haptic = 'none',
    scale = true,
    disabled,
    hitSlop,
    accessibilityLabel,
    accessibilityRole = 'button',
    accessibilityState,
    style,
    children,
}: PressableProps) {
    const pressed = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale ? 1 - (1 - motion.pressScale) * pressed.value : 1 }],
    }));

    const handlePress = () => {
        if (haptic !== 'none') haptics[haptic]();
        onPress?.();
    };

    return (
        <AnimatedPressable
            onPress={handlePress}
            onLongPress={onLongPress}
            onPressIn={() => {
                pressed.value = withTiming(1, { duration: 90 });
            }}
            onPressOut={() => {
                pressed.value = withTiming(0, { duration: motion.duration.fast });
            }}
            disabled={disabled}
            hitSlop={hitSlop}
            accessibilityLabel={accessibilityLabel}
            accessibilityRole={accessibilityRole}
            accessibilityState={{ disabled, ...accessibilityState }}
            style={[style, animatedStyle]}
        >
            {children}
        </AnimatedPressable>
    );
}
