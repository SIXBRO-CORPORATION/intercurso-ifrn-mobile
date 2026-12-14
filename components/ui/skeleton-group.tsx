import { useEffect, type ReactNode } from 'react';
import { View } from 'react-native';
import { cancelAnimation, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { motion } from '@/theme';
import { SkeletonPulseContext } from './skeleton-pulse';

const PULSE_LOW = 0.55;

export function SkeletonGroup({ children }: { children: ReactNode }) {
    const reducedMotion = useReducedMotion();
    const pulse = useSharedValue(1);

    useEffect(() => {
        if (reducedMotion) return;
        pulse.value = withRepeat(withTiming(PULSE_LOW, { duration: motion.duration.pulse / 2 }), -1, true);
        return () => cancelAnimation(pulse);
    }, [reducedMotion, pulse]);

    return (
        <SkeletonPulseContext.Provider value={pulse}>
            <View accessibilityLabel="Carregando" accessibilityRole="progressbar">
                {children}
            </View>
        </SkeletonPulseContext.Provider>
    );
}
