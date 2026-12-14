import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { Pressable } from './pressable';

type CardProps = {
    children: ReactNode;
    onPress?: () => void;
    padding?: 'none' | 'md';
    accessibilityLabel?: string;
    style?: StyleProp<ViewStyle>;
};

export function Card({ children, onPress, padding = 'md', accessibilityLabel, style }: CardProps) {
    const cardStyle = [styles.card, padding === 'md' && styles.padded, style];

    if (!onPress) return <View style={cardStyle}>{children}</View>;

    return (
        <Pressable onPress={onPress} accessibilityLabel={accessibilityLabel} style={cardStyle}>
            {children}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.card,
        overflow: 'hidden',
    },
    padded: {
        paddingVertical: spacing.s14,
        paddingHorizontal: spacing.s16,
    },
});
