import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { colors } from '@/theme';
import { contentOpacity, contentTranslate, lerp, rectAt, shellOpacity, type Rect } from './morph-geometry';

type MorphShellProps = {
    from: Rect;
    to: Rect;
    progress: SharedValue<number>;
    sourceRadius: number;
    preview?: () => ReactNode;
};

export function MorphShell({ from, to, progress, sourceRadius, preview }: MorphShellProps) {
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

const styles = StyleSheet.create({
    shell: {
        position: 'absolute',
        backgroundColor: colors.bg,
        overflow: 'hidden',
    },
});
