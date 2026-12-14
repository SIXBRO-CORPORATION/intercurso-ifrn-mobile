import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/theme';

export function SheetBody({ children }: { children: ReactNode }) {
    return <View style={styles.body}>{children}</View>;
}

const styles = StyleSheet.create({
    body: {
        marginTop: spacing.s16,
        gap: spacing.s12,
    },
});
