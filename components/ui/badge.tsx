import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Text } from './text';

type BadgeTone = 'neutral' | 'live' | 'monitor' | 'danger' | 'solidLive';

type BadgeProps = {
    label: string;
    tone?: BadgeTone;
    icon?: IconName;
};

// Status em cinza neutro por padrão; cor só quando o significado pede (ao vivo, modo monitor, erro).
const palette: Record<BadgeTone, { bg: ColorToken; fg: ColorToken }> = {
    neutral: { bg: 'field', fg: 'textSoft' },
    live: { bg: 'liveTint', fg: 'live' },
    solidLive: { bg: 'live', fg: 'onLive' },
    monitor: { bg: 'monitorDim', fg: 'monitor' },
    danger: { bg: 'dangerTint', fg: 'dangerText' },
};

export function Badge({ label, tone = 'neutral', icon }: BadgeProps) {
    const { bg, fg } = palette[tone];

    return (
        <View style={[styles.badge, { backgroundColor: colors[bg] }]}>
            {icon && <Icon name={icon} size={13} color={colors[fg]} filled />}
            <Text variant="badge" color={fg} numberOfLines={1} style={styles.label}>
                {label}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        flexShrink: 1,
        maxWidth: '100%',
        gap: spacing.s4,
        paddingHorizontal: spacing.s6,
        paddingVertical: spacing.s2,
        borderRadius: radius.r4,
    },
    label: {
        flexShrink: 1,
    },
});
