import { StyleSheet, View } from 'react-native';
import { sizes, spacing } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Text } from './text';

type HoldButtonContentProps = {
    label: string;
    icon?: IconName;
    color: string;
};

export function HoldButtonContent({ label, icon, color }: HoldButtonContentProps) {
    return (
        <View style={styles.content}>
            {icon && <Icon name={icon} size={sizes.icon} color={color} filled />}
            <Text variant="buttonLarge" style={[styles.label, { color }]} numberOfLines={1}>
                {label}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.s10,
        paddingHorizontal: spacing.s20,
        maxWidth: '100%',
    },
    label: {
        flexShrink: 1,
    },
});
