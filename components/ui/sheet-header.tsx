import { StyleSheet, View } from 'react-native';
import { spacing, type ColorToken } from '@/theme';
import { Text } from './text';

type SheetHeaderProps = {
    eyebrow?: string;
    eyebrowColor?: ColorToken;
    title: string;
    subtitle?: string;
};

export function SheetHeader({ eyebrow, eyebrowColor = 'textFaint', title, subtitle }: SheetHeaderProps) {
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

const styles = StyleSheet.create({
    header: {
        marginTop: spacing.s16,
        gap: spacing.s4,
    },
});
