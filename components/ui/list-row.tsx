import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, sizes, spacing, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Pressable } from './pressable';
import { Text } from './text';

type ListRowProps = {
    title: string;
    subtitle?: string;
    subtitleColor?: ColorToken;
    // Ícone ou avatar à esquerda, numa coluna de 40 para os títulos alinharem entre linhas.
    icon?: IconName;
    leading?: ReactNode;
    trailing?: ReactNode | 'chevron';
    onPress?: () => void;
    divider?: boolean;
    accessibilityLabel?: string;
};

export function ListRow({
    title,
    subtitle,
    subtitleColor = 'textFaint',
    icon,
    leading,
    trailing,
    onPress,
    divider = false,
    accessibilityLabel,
}: ListRowProps) {
    const content = (
        <View style={[styles.row, divider && styles.divider]}>
            {(icon || leading) && (
                <View style={styles.leading}>
                    {leading ?? (icon && <Icon name={icon} size={22} color={colors.textMuted} />)}
                </View>
            )}
            <View style={styles.texts}>
                <Text variant="body" numberOfLines={1}>
                    {title}
                </Text>
                {subtitle && (
                    <Text variant="caption" color={subtitleColor} numberOfLines={2}>
                        {subtitle}
                    </Text>
                )}
            </View>
            {trailing === 'chevron' ? (
                <Icon name="chevron_right" size={sizes.iconSmall} color={colors.textFaint} />
            ) : (
                trailing
            )}
        </View>
    );

    if (!onPress) return content;

    return (
        <Pressable onPress={onPress} scale={false} accessibilityLabel={accessibilityLabel ?? title}>
            {content}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s12,
        minHeight: sizes.hit + spacing.s12,
        paddingVertical: spacing.s14,
        paddingHorizontal: spacing.s16,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.divider,
    },
    leading: {
        width: sizes.avatar,
        alignItems: 'center',
    },
    texts: {
        flex: 1,
        gap: spacing.s2,
    },
});
