import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Modal, Pressable as NativePressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
    interpolate,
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
import { colors, haptics, motion, radius, sizes, spacing, type ColorToken } from '@/theme';
import { Text } from './text';

type SheetProps = {
    visible: boolean;
    onClose: () => void;
    // Elemento tocado (MorphSource): o sheet nasce dele e volta para ele.
    originId?: string;
    children: ReactNode;
};

const DISMISS_DISTANCE = 120;
const DISMISS_VELOCITY = 800;
const SHELL_PADDING = spacing.s10 + spacing.s24;

export function Sheet({ visible, onClose, originId, children }: SheetProps) {
    const window = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const reducedMotion = useReducedMotion();
    const { measure, activeId, progress } = useMorph();
    const [mounted, setMounted] = useState(visible);
    const [origin, setOrigin] = useState<Rect | null>(null);
    const [height, setHeight] = useState(0);
    const drag = useSharedValue(0);

    const duration = reducedMotion ? motion.duration.fast : motion.duration.morph;
    const frame: Rect = {
        x: spacing.s8,
        y: window.height - insets.bottom - spacing.s8 - height,
        width: window.width - spacing.s8 * 2,
        height,
    };
    // Sem origem, sobe de baixo: a "origem" vira uma faixa logo abaixo da tela.
    const from: Rect = origin ?? { x: frame.x, y: window.height, width: frame.width, height };

    const finishClose = useCallback(() => {
        setMounted(false);
        activeId.value = null;
    }, [activeId]);

    useEffect(() => {
        if (visible) {
            setMounted(true);
            drag.value = 0;
            progress.value = 0;
            if (originId) {
                measure(originId).then((rect) => {
                    setOrigin(rect);
                    if (rect) activeId.value = originId;
                });
            } else {
                setOrigin(null);
            }
            return;
        }
        if (!mounted) return;
        progress.value = withTiming(0, { duration, easing: motion.easing.standard }, (finished) => {
            if (finished) runOnJS(finishClose)();
        });
        // Reage só à troca de visible: as outras dependências são estáveis ou lidas no momento.
    }, [visible]);

    // Só anima depois de medir a altura do conteúdo; antes disso o sheet fica invisível.
    useEffect(() => {
        if (visible && height > 0) {
            progress.value = withTiming(1, { duration, easing: motion.easing.standard });
        }
    }, [visible, height, origin, duration, progress]);

    const pan = Gesture.Pan()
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
            borderRadius: lerp(radius.card, radius.sheet, progress.value),
            opacity: origin ? shellOpacity(progress.value) : 1,
        };
    });

    const contentStyle = useAnimatedStyle(() => ({
        opacity: origin ? contentOpacity(progress.value) : interpolate(progress.value, [0, 0.4], [0, 1], 'clamp'),
        transform: [{ translateY: contentTranslate(progress.value) }],
    }));

    if (!mounted) return null;

    return (
        <Modal transparent visible animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={onClose}>
            <GestureHandlerRootView style={styles.root}>
                <Animated.View style={[StyleSheet.absoluteFill, styles.scrim, scrimStyle]}>
                    <NativePressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Fechar" />
                </Animated.View>
                <GestureDetector gesture={pan}>
                    <Animated.View style={[styles.shell, shellStyle, height === 0 && styles.measuring]}>
                        <Animated.View
                            style={contentStyle}
                            onLayout={(event) => setHeight(event.nativeEvent.layout.height + SHELL_PADDING)}
                        >
                            <View style={styles.handle} />
                            {children}
                        </Animated.View>
                    </Animated.View>
                </GestureDetector>
            </GestureHandlerRootView>
        </Modal>
    );
}

type SheetHeaderProps = {
    eyebrow?: string;
    eyebrowColor?: ColorToken;
    title: string;
    subtitle?: string;
};

function Header({ eyebrow, eyebrowColor = 'textFaint', title, subtitle }: SheetHeaderProps) {
    return (
        <View style={styles.header}>
            {eyebrow && (
                <Text variant="label" color={eyebrowColor}>
                    {eyebrow}
                </Text>
            )}
            <Text variant="headline">{title}</Text>
            {subtitle && (
                <Text variant="callout" color="textMuted">
                    {subtitle}
                </Text>
            )}
        </View>
    );
}

function Body({ children }: { children: ReactNode }) {
    return <View style={styles.body}>{children}</View>;
}

function Actions({ children }: { children: ReactNode }) {
    return <View style={styles.actions}>{children}</View>;
}

Sheet.Header = Header;
Sheet.Body = Body;
Sheet.Actions = Actions;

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
        paddingBottom: spacing.s24,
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
    header: {
        marginTop: spacing.s16,
        gap: spacing.s4,
    },
    body: {
        marginTop: spacing.s16,
        gap: spacing.s12,
    },
    actions: {
        marginTop: spacing.s20,
        gap: spacing.s10,
    },
});
