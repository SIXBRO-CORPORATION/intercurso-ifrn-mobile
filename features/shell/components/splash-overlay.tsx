import { useEffect, useState } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { rectAt, useMorph, type Rect } from '@/components/motion';
import { LOGO_ASPECT, LOGO_SOURCE } from '@/features/season';
import { useAuth } from '@/hooks/useAuth';
import { colors, motion } from '@/theme';

// Mesmo tamanho do splash nativo (app.json), para a troca nativo → JS não ter salto.
const SPLASH_LOGO_HEIGHT = 150;
const TARGET_ID = 'home-logo';
const TARGET_POLL_MS = 50;
const TARGET_WAIT_MS = 150;

// 1.1 Abertura: o logo do splash encolhe até o logo do cabeçalho do Início (o mesmo elemento), sem corte
// seco. Sem cabeçalho para mirar (outra aba, sem temporada, movimento reduzido), só some.
export function SplashOverlay() {
    const { isInitializing } = useAuth();
    const window = useWindowDimensions();
    const reducedMotion = useReducedMotion();
    const { measure, activeId, progress: morphProgress } = useMorph();
    const [target, setTarget] = useState<Rect | null>(null);
    const [visible, setVisible] = useState(true);
    const progress = useSharedValue(0);

    const width = SPLASH_LOGO_HEIGHT * LOGO_ASPECT;
    const from: Rect = {
        x: (window.width - width) / 2,
        y: (window.height - SPLASH_LOGO_HEIGHT) / 2,
        width,
        height: SPLASH_LOGO_HEIGHT,
    };

    useEffect(() => {
        if (isInitializing) return;
        let waited = 0;
        let cancelled = false;

        const finish = () => {
            activeId.value = null;
            morphProgress.value = 0;
            setVisible(false);
        };

        const run = (rect: Rect | null) => {
            if (cancelled) return;
            const fly = rect && !reducedMotion;
            if (fly) {
                // O logo de verdade fica escondido enquanto o do splash voa até ele.
                activeId.value = TARGET_ID;
                morphProgress.value = 1;
                setTarget(rect);
            }
            const duration = fly ? motion.duration.splash : motion.duration.fast;
            progress.value = withTiming(1, { duration, easing: motion.easing.standard }, (done) => {
                if (done) runOnJS(finish)();
            });
        };

        const poll = async () => {
            const rect = await measure(TARGET_ID);
            if (rect || waited >= TARGET_WAIT_MS) return run(rect);
            waited += TARGET_POLL_MS;
            setTimeout(poll, TARGET_POLL_MS);
        };
        poll();

        return () => {
            cancelled = true;
        };
    }, [activeId, isInitializing, measure, morphProgress, progress, reducedMotion]);

    const backdropStyle = useAnimatedStyle(() => ({ opacity: 1 - progress.value }));
    const logoStyle = useAnimatedStyle(() => {
        const rect = target ? rectAt(from, target, progress.value) : from;
        return {
            left: rect.x,
            top: rect.y,
            width: rect.width,
            height: rect.height,
            opacity: target ? 1 : 1 - progress.value,
        };
    });

    if (!visible) return null;

    return (
        <Animated.View pointerEvents="none" style={StyleSheet.absoluteFill}>
            <Animated.View style={[StyleSheet.absoluteFill, styles.backdrop, backdropStyle]} />
            <Animated.Image source={LOGO_SOURCE} style={[styles.logo, logoStyle]} />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        backgroundColor: colors.bg,
    },
    logo: {
        position: 'absolute',
    },
});
