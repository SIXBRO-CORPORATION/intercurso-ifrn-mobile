import { Easing } from 'react-native-reanimated';

export const motion = {
    duration: { fast: 150, base: 250, morph: 420, pulse: 1200, splash: 450 },
    easing: {
        standard: Easing.bezier(0.2, 0.8, 0.2, 1),
        spring: Easing.bezier(0.34, 1.56, 0.64, 1),
        linear: Easing.linear,
    },
    pressScale: 0.97,
    undoMs: 5000,
    holdMs: 1200,
    morphPhases: { sourceOut: 0.35, contentIn: 0.6, contentDelay: 0.3, contentRise: 12 },
} as const;
