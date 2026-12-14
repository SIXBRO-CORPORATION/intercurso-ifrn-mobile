import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';

export function SheetActions({ children }: { children: ReactNode }) {
    return <View style={styles.actions}>{children}</View>;
}

const styles = StyleSheet.create({
    actions: {
        marginTop: spacing.s20,
        gap: spacing.s10,
    },
});
