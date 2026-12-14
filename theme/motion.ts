import { Easing } from 'react-native-reanimated';

export const motion = {
    // splash: o logo encolhe até o cabeçalho; somado à espera pelo alvo, a abertura fica em até 600 ms.
    duration: { fast: 150, base: 250, morph: 420, pulse: 1200, splash: 450 },
    easing: {
        // "Suave" do protótipo: o padrão de toda transformação.
        standard: Easing.bezier(0.2, 0.8, 0.2, 1),
        // "Mola" do protótipo: só para coisas que comemoram (revelar, acender).
        spring: Easing.bezier(0.34, 1.56, 0.64, 1),
        linear: Easing.linear,
    },
    pressScale: 0.97,
    undoMs: 5000,
    holdMs: 1200,
    morphPhases: { sourceOut: 0.35, contentIn: 0.6, contentDelay: 0.3, contentRise: 12 },
} as const;
