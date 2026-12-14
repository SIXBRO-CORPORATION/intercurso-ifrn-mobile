import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Modal, Pressable as NativePressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
    interpolate,
    ReduceMotion,
    runOnJS,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
    withSpring,
    withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMorph } from '@/components/motion/morph-provider';
import {
    contentOpacity,
    contentTranslate,
    lerp,
    rectAt,
    shellOpacity,
    type Rect,
} from '@/components/motion/morph-geometry';
import { colors, haptics, motion, radius, sizes, spacing } from '@/theme';

type SheetProps = {
    visible: boolean;
    onClose: () => void;
    originId?: string;
    placement?: 'floating' | 'docked';
    children: ReactNode;
};

const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 800;

export function SheetRoot({ visible, onClose, originId, placement = 'floating', children }: SheetProps) {
    const window = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const reducedMotion = useReducedMotion();
    const { measure, activeId, progress } = useMorph();
    const [mounted, setMounted] = useState(visible);
    const [origin, setOrigin] = useState<Rect | null>(null);
    const [contentHeight, setContentHeight] = useState(0);
    const [ready, setReady] = useState(false);
    const drag = useSharedValue(0);

    const docked = placement === 'docked';
    const bottomPadding = docked ? spacing.s34 + insets.bottom : spacing.s24;
    const maxHeight = docked
        ? window.height - insets.top - spacing.s8
        : window.height - insets.top - insets.bottom - spacing.s8 * 2;
    const height = Math.min(contentHeight, maxHeight);
    const clamped = contentHeight > maxHeight;

    const duration = reducedMotion ? motion.duration.fast : motion.duration.morph;
    const timing = { duration, easing: motion.easing.standard, reduceMotion: ReduceMotion.Never };
    const frame: Rect = docked
        ? { x: 0, y: window.height - height, width: window.width, height }
        : {
              x: spacing.s8,
              y: window.height - insets.bottom - spacing.s8 - height,
              width: window.width - spacing.s8 * 2,
              height,
          };
    const from: Rect = reducedMotion ? frame : (origin ?? { x: frame.x, y: window.height, width: frame.width, height });
    const fadeOnly = reducedMotion || origin !== null;

    const finishClose = useCallback(() => {
        setMounted(false);
        activeId.value = null;
    }, [activeId]);

    useEffect(() => {
        if (visible) {
            setMounted(true);
            setOrigin(null);
            setReady(false);
            drag.value = 0;
            progress.value = 0;
            if (!originId) {
                setReady(true);
                return;
            }
            let cancelled = false;
            measure(originId).then((rect) => {
                if (cancelled) return;
                if (rect) activeId.value = originId;
                setOrigin(rect);
                setReady(true);
            });
            return () => {
                cancelled = true;
            };
        }
        if (!mounted) return;
        progress.value = withTiming(0, timing, (finished) => {
            if (finished) runOnJS(finishClose)();
        });
    }, [visible]);

    useEffect(() => {
        if (visible && ready && height > 0) progress.value = withTiming(1, timing);
    }, [visible, ready, height > 0]);

    useEffect(
        () => () => {
            if (originId && activeId.value === originId) {
                activeId.value = null;
                progress.value = 0;
            }
        },
        [originId, activeId, progress]
    );

    const pan = Gesture.Pan()
        .enabled(!clamped)
        .activeOffsetY(8)
        .onUpdate((event) => {
            drag.value = Math.max(0, event.translationY);
        })
        .onEnd((event) => {
            if (event.translationY > DISMISS_DISTANCE || event.velocityY > DISMISS_VELOCITY) {
                runOnJS(haptics.press)();
                runOnJS(onClose)();
            } else {
                drag.value = withSpring(0, { damping: 20, stiffness: 240 });
            }
        });

    const scrimStyle = useAnimatedStyle(() => ({ opacity: progress.value }));

    const shellStyle = useAnimatedStyle(() => {
        const rect = rectAt(from, frame, progress.value);
        return {
            left: rect.x,
            top: rect.y + drag.value,
            width: rect.width,
            height: height > 0 ? rect.height : undefined,
            borderRadius: docked ? 0 : lerp(radius.card, radius.sheet, progress.value),
            opacity: fadeOnly ? shellOpacity(progress.value) : 1,
        };
    });

    const contentStyle = useAnimatedStyle(() => ({
        opacity: fadeOnly ? contentOpacity(progress.value) : interpolate(progress.value, [0, 0.4], [0, 1], 'clamp'),
        transform: [{ translateY: contentTranslate(progress.value) }],
    }));

    if (!mounted) return null;

    return (
        <Modal transparent visible animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
            <GestureHandlerRootView style={styles.root}>
                <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, scrimStyle]}>
                    <NativePressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityRole="button" accessibilityLabel="Fechar" />
                </Animated.View>
                <GestureDetector gesture={pan}>
                    <Animated.View
                        style={[
                            styles.shell,
                            docked && styles.docked,
                            { paddingBottom: bottomPadding },
                            shellStyle,
                            height === 0 && styles.measuring,
                        ]}
                    >
                        <ScrollView scrollEnabled={clamped} bounces={false} showsVerticalScrollIndicator={clamped}>
                            <Animated.View
                                style={contentStyle}
                                onLayout={(event) => setContentHeight(event.nativeEvent.layout.height + spacing.s10 + bottomPadding)}
                            >
                                <View style={styles.handle} />
                                {children}
                            </Animated.View>
                        </ScrollView>
                    </Animated.View>
                </GestureDetector>
            </GestureHandlerRootView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
    },
    scrim: {
        backgroundColor: colors.scrim,
    },
    shell: {
        position: 'absolute',
        backgroundColor: colors.sheet,
        overflow: 'hidden',
        paddingTop: spacing.s10,
        paddingHorizontal: spacing.s20,
    },
    docked: {
        backgroundColor: colors.surface,
        borderTopLeftRadius: radius.r28,
        borderTopRightRadius: radius.r28,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.raisedAlt,
    },
    measuring: {
        opacity: 0,
    },
    handle: {
        alignSelf: 'center',
        width: sizes.handle.width,
        height: sizes.handle.height,
        borderRadius: sizes.handle.height / 2,
        backgroundColor: colors.handle,
    },
});
