import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';

export function SkeletonStack({ gap = spacing.s8, children }: { gap?: number; children: ReactNode }) {
    return <View style={[styles.stack, { gap }]}>{children}</View>;
}

const styles = StyleSheet.create({
    stack: {
        flexDirection: 'column',
    },
});
