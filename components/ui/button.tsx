import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, sizes, spacing, type ColorToken } from '@/theme';
import { ActivityIcon } from './activity-icon';
import { Icon, type IconName } from './icon/icon';
import { Pressable } from './pressable';
import { Text } from './text';

type ButtonVariant = 'primary' | 'live' | 'secondary' | 'monitor' | 'danger' | 'text';

type ButtonProps = {
    label: string;
    onPress: () => void;
    variant?: ButtonVariant;
    icon?: IconName;
    // Em andamento: mantém a largura e troca o rótulo, para a pessoa saber que algo está acontecendo.
    pending?: boolean;
    pendingLabel?: string;
    disabled?: boolean;
    accessibilityLabel?: string;
    style?: StyleProp<ViewStyle>;
};

const palette: Record<ButtonVariant, { bg: ColorToken; fg: ColorToken }> = {
    primary: { bg: 'text', fg: 'onLight' },
    live: { bg: 'live', fg: 'onLive' },
    secondary: { bg: 'field', fg: 'text' },
    monitor: { bg: 'monitor', fg: 'onLight' },
    danger: { bg: 'dangerButton', fg: 'onDanger' },
    // Agora não, Cancelar: sem fundo, para não competir com a ação principal.
    text: { bg: 'transparent', fg: 'textSoft' },
};

export function Button({
    label,
    onPress,
    variant = 'primary',
    icon,
    pending = false,
    pendingLabel,
    disabled = false,
    accessibilityLabel,
    style,
}: ButtonProps) {
    const { bg, fg } = palette[variant];
    const isSecondary = variant === 'secondary' || variant === 'text';
    const inactive = disabled || pending;

    return (
        <Pressable
            onPress={onPress}
            disabled={inactive}
            haptic={isSecondary ? 'none' : 'press'}
            accessibilityLabel={accessibilityLabel ?? label}
            accessibilityState={{ busy: pending }}
            style={[
                styles.base,
                isSecondary ? styles.secondary : styles.primary,
                { backgroundColor: colors[bg] },
                disabled && styles.disabled,
                style,
            ]}
        >
            <View style={styles.content}>
                {icon && !pending && <Icon name={icon} size={sizes.iconSmall} color={colors[fg]} />}
                {pending && <ActivityIcon size={sizes.iconSmall} color={colors[fg]} />}
                <Text variant={isSecondary ? 'body' : 'button'} color={fg} numberOfLines={1} style={styles.label}>
                    {pending && pendingLabel ? pendingLabel : label}
                </Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.s20,
    },
    primary: {
        height: sizes.button,
        borderRadius: sizes.button / 2,
    },
    secondary: {
        height: sizes.buttonSecondary,
        borderRadius: radius.r24,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s8,
        maxWidth: '100%',
    },
    label: {
        flexShrink: 1,
    },
    disabled: {
        opacity: 0.4,
    },
});
