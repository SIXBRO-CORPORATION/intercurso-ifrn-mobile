import { useEffect } from 'react';
import Animated, {
    cancelAnimation,
    Easing,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';
import { colors, sizes } from '@/theme';
import { Icon } from './icon/icon';

type ActivityIconProps = {
    size?: number;
    color?: string;
};

// Indicador pequeno, só dentro de botão ou linha. Página carregando usa skeleton, nunca isto.
export function ActivityIcon({ size = sizes.iconSmall, color = colors.text }: ActivityIconProps) {
    const reducedMotion = useReducedMotion();
    const rotation = useSharedValue(0);

    useEffect(() => {
        if (reducedMotion) return;
        rotation.value = withRepeat(withTiming(360, { duration: 900, easing: Easing.linear }), -1);
        return () => cancelAnimation(rotation);
    }, [reducedMotion, rotation]);

    const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }));

    return (
        <Animated.View style={style} accessibilityRole="progressbar">
            <Icon name="progress_activity" size={size} color={color} />
        </Animated.View>
    );
}
