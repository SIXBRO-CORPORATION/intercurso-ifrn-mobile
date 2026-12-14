import { StyleSheet, View } from 'react-native';
import { Icon, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';

export function YouFirstSeasonPill() {
    return (
        <View style={styles.pill}>
            <Icon name="flag" size={sizes.iconPill} color={colors.live} />
            <Text variant="subtitleStrong" color="textSoft">
                Primeira temporada
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    pill: {
        marginTop: spacing.s12,
        height: sizes.profilePill,
        paddingLeft: spacing.s8,
        paddingRight: spacing.s12,
        borderRadius: sizes.profilePill / 2,
        backgroundColor: colors.field,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s6,
    },
});
