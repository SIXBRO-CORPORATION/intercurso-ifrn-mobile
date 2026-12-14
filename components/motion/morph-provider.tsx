import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { useWindowDimensions, type View } from 'react-native';
import {
    ReduceMotion,
    runOnJS,
    useReducedMotion,
    useSharedValue,
    withTiming,
    type SharedValue,
} from 'react-native-reanimated';
import { motion } from '@/theme';
import type { Rect } from './morph-geometry';
import { MorphShell } from './morph-shell';

type ExpandOptions = {
    onExpanded: () => void;
    renderPreview?: () => ReactNode;
    sourceRadius?: number;
};

type MorphContextValue = {
    register: (id: string, ref: RefObject<View | null>) => () => void;
    measure: (id: string) => Promise<Rect | null>;
    expand: (id: string, options: ExpandOptions) => Promise<void>;
    collapse: (id: string, onCollapsed?: () => void) => Promise<void>;
    /** Called by the destination once it has painted, so the expand overlay can leave without exposing the origin. */
    landed: () => void;
    activeId: SharedValue<string | null>;
    progress: SharedValue<number>;
};

type OverlayState = { from: Rect; preview?: () => ReactNode; sourceRadius: number } | null;

// Upper bound for a destination that never reports landing; past it the overlay leaves anyway.
const LANDING_TIMEOUT_MS = 1500;

const MorphContext = createContext<MorphContextValue | null>(null);

export function MorphProvider({ children }: { children: ReactNode }) {
    const window = useWindowDimensions();
    const reducedMotion = useReducedMotion();
    const sources = useRef(new Map<string, RefObject<View | null>>());
    const activeId = useSharedValue<string | null>(null);
    const progress = useSharedValue(0);
    const [overlay, setOverlay] = useState<OverlayState>(null);
    const pendingLanding = useRef<(() => void) | null>(null);
    const screenRect = useCallback(() => ({ x: 0, y: 0, width: window.width, height: window.height }), [window.width, window.height]);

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
                    resolve(width > 0 ? { x, y, width, height } : null);
                });
            }),
        []
    );

    const duration = reducedMotion ? motion.duration.fast : motion.duration.morph;

    const animateTo = useCallback(
        (target: 0 | 1, done: () => void) => {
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
                    const release = () => {
                        clearTimeout(timeout);
                        pendingLanding.current = null;
                        setOverlay(null);
                        activeId.value = null;
                        progress.value = 0;
                        resolve();
                    };
                    const timeout = setTimeout(release, LANDING_TIMEOUT_MS);
                    pendingLanding.current = release;
                    onExpanded();
                })
            );
        },
        [activeId, animateTo, measure, progress]
    );

    const landed = useCallback(() => {
        pendingLanding.current?.();
    }, []);

    const collapse = useCallback(
        async (id: string, onCollapsed?: () => void) => {
            const from = (await measure(id)) ?? screenRect();
            onCollapsed?.();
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
        [activeId, animateTo, measure, progress, screenRect]
    );

    const value = useMemo(
        () => ({ register, measure, expand, collapse, landed, activeId, progress }),
        [register, measure, expand, collapse, landed, activeId, progress]
    );

    const screen = { x: 0, y: 0, width: window.width, height: window.height };

    return (
        <MorphContext.Provider value={value}>
            {children}
            {overlay && <MorphShell from={reducedMotion ? screen : overlay.from} to={screen} progress={progress} sourceRadius={overlay.sourceRadius} preview={overlay.preview} />}
        </MorphContext.Provider>
    );
}

export function useMorph() {
    const context = useContext(MorphContext);
    if (!context) throw new Error('useMorph precisa estar dentro de MorphProvider');
    return context;
}
