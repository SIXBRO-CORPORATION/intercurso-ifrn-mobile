import { motion } from '@/theme';

export type Rect = { x: number; y: number; width: number; height: number };

const { sourceOut, contentIn, contentDelay, contentRise } = motion.morphPhases;

export function lerp(from: number, to: number, t: number) {
    'worklet';
    return from + (to - from) * t;
}

export function clamp01(value: number) {
    'worklet';
    return Math.min(1, Math.max(0, value));
}

// Origem: some nos primeiros 35% da transformação.
export function sourceOpacity(progress: number) {
    'worklet';
    return 1 - clamp01(progress / sourceOut);
}

// Casca (o retângulo que cresce): aparece enquanto a origem some, para as duas se cruzarem.
export function shellOpacity(progress: number) {
    'worklet';
    return clamp01(progress / sourceOut);
}

// Destino: entra em 60% do tempo, depois de 30%, subindo 12 dp.
export function contentOpacity(progress: number) {
    'worklet';
    return clamp01((progress - contentDelay) / contentIn);
}

export function contentTranslate(progress: number) {
    'worklet';
    return (1 - contentOpacity(progress)) * contentRise;
}

export function rectAt(from: Rect, to: Rect, t: number): Rect {
    'worklet';
    return {
        x: lerp(from.x, to.x, t),
        y: lerp(from.y, to.y, t),
        width: lerp(from.width, to.width, t),
        height: lerp(from.height, to.height, t),
    };
}
