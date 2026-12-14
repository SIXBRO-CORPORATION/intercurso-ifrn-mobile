import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { colors, sizes, spacing, type ColorToken } from '@/theme';
import { IconButton } from './icon-button';
import { Text } from './text';

type HeaderProps = {
    title: string;
    subtitle?: string;
    subtitleColor?: ColorToken;
    onBack?: () => void;
    trailing?: ReactNode;
};

// Título grande à esquerda (28/34). Com "voltar": seta no Android, chevron no iOS, sempre à esquerda.
export function Header({ title, subtitle, subtitleColor = 'textMuted', onBack, trailing }: HeaderProps) {
    return (
        <View style={styles.container}>
            {(onBack || trailing) && (
                <View style={styles.bar}>
                    {onBack ? (
                        <IconButton
                            icon={Platform.OS === 'android' ? 'arrow_back' : 'chevron_left'}
                            onPress={onBack}
                            accessibilityLabel="Voltar"
                            size={Platform.OS === 'android' ? sizes.icon : 28}
                        />
                    ) : (
                        <View />
                    )}
                    {trailing}
                </View>
            )}
            <View style={styles.titles}>
                <Text variant="title" accessibilityRole="header">
                    {title}
                </Text>
                {subtitle && (
                    <Text variant="footnote" color={subtitleColor}>
                        {subtitle}
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.screen,
        paddingTop: spacing.s4,
        backgroundColor: colors.bg,
    },
    bar: {
        height: sizes.hit,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginLeft: -spacing.s8,
    },
    titles: {
        paddingTop: spacing.s20,
        gap: spacing.s8,
    },
});
