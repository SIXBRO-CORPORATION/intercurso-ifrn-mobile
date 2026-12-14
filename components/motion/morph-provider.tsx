import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { StyleSheet, useWindowDimensions, type View } from 'react-native';
import Animated, {
    ReduceMotion,
    runOnJS,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withTiming,
    type SharedValue,
} from 'react-native-reanimated';
import { colors, motion } from '@/theme';
import { contentOpacity, contentTranslate, lerp, rectAt, shellOpacity, type Rect } from './morph-geometry';

type ExpandOptions = {
    // Chamado quando a casca cobre a tela: é a hora de trocar de rota (sem animação do router).
    onExpanded: () => void;
    // O que o app já sabe do destino (título, placar da linha tocada) aparece durante a transformação.
    renderPreview?: () => ReactNode;
    sourceRadius?: number;
};

type MorphContextValue = {
    register: (id: string, ref: RefObject<View | null>) => () => void;
    measure: (id: string) => Promise<Rect | null>;
    expand: (id: string, options: ExpandOptions) => Promise<void>;
    collapse: (id: string, onCollapsed?: () => void) => Promise<void>;
    activeId: SharedValue<string | null>;
    progress: SharedValue<number>;
};

type OverlayState = { from: Rect; preview?: () => ReactNode; sourceRadius: number } | null;

const MorphContext = createContext<MorphContextValue | null>(null);

export function MorphProvider({ children }: { children: ReactNode }) {
    const window = useWindowDimensions();
    const reducedMotion = useReducedMotion();
    const sources = useRef(new Map<string, RefObject<View | null>>());
    const activeId = useSharedValue<string | null>(null);
    const progress = useSharedValue(0);
    const [overlay, setOverlay] = useState<OverlayState>(null);
    const lastRect = useRef(new Map<string, Rect>());

    const register = useCallback((id: string, ref: RefObject<View | null>) => {
        sources.current.set(id, ref);
        return () => {
            if (sources.current.get(id) === ref) sources.current.delete(id);
        };
    }, []);

    const measure = useCallback(
        (id: string) =>
            new Promise<Rect | null>((resolve) => {
                const node = sources.current.get(id)?.current;
                if (!node) return resolve(null);
                node.measureInWindow((x, y, width, height) => {
                    const rect = width > 0 ? { x, y, width, height } : null;
                    if (rect) lastRect.current.set(id, rect);
                    resolve(rect);
                });
            }),
        []
    );

    const duration = reducedMotion ? motion.duration.fast : motion.duration.morph;

    const animateTo = useCallback(
        (target: 0 | 1, done: () => void) => {
            // Movimento reduzido: sem geometria, só um fade curto (spec 4.1). Never para o fade acontecer de fato.
            const reduceMotion = ReduceMotion.Never;
            progress.value = withTiming(target, { duration, easing: motion.easing.standard, reduceMotion }, (finished) => {
                if (finished) runOnJS(done)();
            });
        },
        [duration, progress]
    );

    const expand = useCallback(
        async (id: string, { onExpanded, renderPreview, sourceRadius = 0 }: ExpandOptions) => {
            const from = await measure(id);
            if (!from) {
                onExpanded();
                return;
            }
            activeId.value = id;
            progress.value = 0;
            setOverlay({ from, preview: renderPreview, sourceRadius });
            await new Promise<void>((resolve) =>
                animateTo(1, () => {
                    onExpanded();
                    // Um quadro para a rota nova montar antes de a casca sumir.
                    setTimeout(() => {
                        setOverlay(null);
                        // A origem fica na tela de trás; ela volta a aparecer para o "voltar" encontrar algo.
                        activeId.value = null;
                        progress.value = 0;
                        resolve();
                    }, 80);
                })
            );
        },
        [activeId, animateTo, measure, progress]
    );

    const collapse = useCallback(
        async (id: string, onCollapsed?: () => void) => {
            const from = (await measure(id)) ?? lastRect.current.get(id);
            onCollapsed?.();
            if (!from) {
                activeId.value = null;
                progress.value = 0;
                return;
            }
            activeId.value = id;
            progress.value = 1;
            setOverlay({ from, sourceRadius: 0 });
            await new Promise<void>((resolve) =>
                animateTo(0, () => {
                    setOverlay(null);
                    activeId.value = null;
                    resolve();
                })
            );
        },
        [activeId, animateTo, measure, progress]
    );

    const value = useMemo(
        () => ({ register, measure, expand, collapse, activeId, progress }),
        [register, measure, expand, collapse, activeId, progress]
    );

    const screen = { x: 0, y: 0, width: window.width, height: window.height };

    return (
        <MorphContext.Provider value={value}>
            {children}
            {overlay && <MorphShell from={reducedMotion ? screen : overlay.from} to={screen} progress={progress} sourceRadius={overlay.sourceRadius} preview={overlay.preview} />}
        </MorphContext.Provider>
    );
}

type MorphShellProps = {
    from: Rect;
    to: Rect;
    progress: SharedValue<number>;
    sourceRadius: number;
    preview?: () => ReactNode;
};

function MorphShell({ from, to, progress, sourceRadius, preview }: MorphShellProps) {
    const shellStyle = useAnimatedStyle(() => {
        const rect = rectAt(from, to, progress.value);
        return {
            left: rect.x,
            top: rect.y,
            width: rect.width,
            height: rect.height,
            borderRadius: lerp(sourceRadius, 0, progress.value),
            opacity: shellOpacity(progress.value),
        };
    });

    const contentStyle = useAnimatedStyle(() => ({
        opacity: contentOpacity(progress.value),
        transform: [{ translateY: contentTranslate(progress.value) }],
    }));

    return (
        <Animated.View pointerEvents="none" style={[styles.shell, shellStyle]}>
            {preview && <Animated.View style={[{ width: to.width, height: to.height }, contentStyle]}>{preview()}</Animated.View>}
        </Animated.View>
    );
}

export function useMorph() {
    const context = useContext(MorphContext);
    if (!context) throw new Error('useMorph precisa estar dentro de MorphProvider');
    return context;
}

const styles = StyleSheet.create({
    shell: {
        position: 'absolute',
        backgroundColor: colors.bg,
        overflow: 'hidden',
    },
});
