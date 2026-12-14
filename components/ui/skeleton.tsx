import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { type DimensionValue, StyleSheet, View } from 'react-native';
import Animated, {
    cancelAnimation,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withRepeat,
    withTiming,
    type SharedValue,
} from 'react-native-reanimated';
import { colors, motion, radius } from '@/theme';

// Um único pulso por tela: todos os blocos respiram juntos, como uma superfície só.
const PulseContext = createContext<SharedValue<number> | null>(null);

function Group({ children }: { children: ReactNode }) {
    const reducedMotion = useReducedMotion();
    const pulse = useSharedValue(1);

    useEffect(() => {
        if (reducedMotion) return;
        pulse.value = withRepeat(withTiming(0.55, { duration: motion.duration.pulse / 2 }), -1, true);
        return () => cancelAnimation(pulse);
    }, [reducedMotion, pulse]);

    return (
        <PulseContext.Provider value={pulse}>
            <View accessibilityLabel="Carregando" accessibilityRole="progressbar">
                {children}
            </View>
        </PulseContext.Provider>
    );
}

function Shape({ width, height, borderRadius, color }: { width?: DimensionValue; height: number; borderRadius: number; color: string }) {
    const pulse = useContext(PulseContext);
    const animatedStyle = useAnimatedStyle(() => ({ opacity: pulse ? pulse.value : 1 }));

    return <Animated.View style={[{ width, height, borderRadius, backgroundColor: color }, animatedStyle]} />;
}

// Linha de texto: barra arredondada (#1c1f1d).
function Bar({ width, height = 12 }: { width: DimensionValue; height?: number }) {
    return <Shape width={width} height={height} borderRadius={height / 2} color={colors.skeleton} />;
}

// Card: bloco na cor da superfície (#171a18), raio de card.
function Block({ width = '100%', height, borderRadius = radius.card }: { width?: DimensionValue; height: number; borderRadius?: number }) {
    return <Shape width={width} height={height} borderRadius={borderRadius} color={colors.surface} />;
}

function Circle({ size }: { size: number }) {
    return <Shape width={size} height={size} borderRadius={size / 2} color={colors.skeleton} />;
}

function Stack({ gap = 8, children }: { gap?: number; children: ReactNode }) {
    return <View style={[styles.stack, { gap }]}>{children}</View>;
}

export const Skeleton = { Group, Bar, Block, Circle, Stack };

const styles = StyleSheet.create({
    stack: {
        flexDirection: 'column',
    },
});
