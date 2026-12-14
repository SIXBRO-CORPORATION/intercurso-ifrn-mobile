import { StyleSheet, View } from 'react-native';
import { Icon, Text, type IconName } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';

export function YouGuestPerk({ icon, label }: { icon: IconName; label: string }) {
    return (
        <View style={styles.perk}>
            <Icon name={icon} size={sizes.iconPerk} color={colors.textMuted} />
            <Text variant="body" style={styles.label}>
                {label}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    perk: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s14,
    },
    label: {
        flex: 1,
    },
});
