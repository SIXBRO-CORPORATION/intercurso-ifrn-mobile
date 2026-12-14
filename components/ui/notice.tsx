import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Pressable } from './pressable';
import { Text } from './text';

type NoticeTone = 'warning' | 'danger' | 'info' | 'live' | 'monitor';

type NoticeProps = {
    tone: NoticeTone;
    title: string;
    message?: string;
    icon?: IconName;
    action?: { label: string; onPress: () => void };
};

// Alerta limpo: card neutro, cor só no ícone e no rótulo curto. Todo bloqueio leva uma saída (action).
const toneMap: Record<NoticeTone, { color: ColorToken; icon: IconName }> = {
    warning: { color: 'monitor', icon: 'warning' },
    monitor: { color: 'monitor', icon: 'info' },
    danger: { color: 'danger', icon: 'error' },
    info: { color: 'textMuted', icon: 'info' },
    live: { color: 'live', icon: 'check_circle' },
};

export function Notice({ tone, title, message, icon, action }: NoticeProps) {
    const { color, icon: defaultIcon } = toneMap[tone];

    return (
        <View style={styles.card} accessibilityRole="alert">
            <Icon name={icon ?? defaultIcon} size={22} color={colors[color]} filled />
            <View style={styles.texts}>
                <Text variant="bodyStrong" color={tone === 'info' ? 'text' : color}>
                    {title}
                </Text>
                {message && (
                    <Text variant="footnote" color="textMuted">
                        {message}
                    </Text>
                )}
                {action && (
                    <Pressable onPress={action.onPress} haptic="press" style={styles.action}>
                        <Text variant="subtitle" color="text">
                            {action.label}
                        </Text>
                    </Pressable>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        gap: spacing.s12,
        padding: spacing.s16,
        borderRadius: radius.card,
        backgroundColor: colors.surface,
    },
    texts: {
        flex: 1,
        gap: spacing.s4,
    },
    action: {
        alignSelf: 'flex-start',
        marginTop: spacing.s8,
        paddingHorizontal: spacing.s14,
        height: 36,
        justifyContent: 'center',
        borderRadius: radius.r18,
        backgroundColor: colors.raised,
    },
});
