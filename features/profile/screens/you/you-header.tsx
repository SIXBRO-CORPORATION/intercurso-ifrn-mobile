import { StyleSheet, View } from 'react-native';
import { Avatar, Badge, Text } from '@/components/ui';
import { sizes, spacing } from '@/theme';
import { UserRoleLabel } from '@/types/enums';
import type { User } from '@/types/user';
import { campusName } from '@/utils/campus-label';
import { teamInitials } from '@/utils/team-initials';

function roleLabel(user: User): string {
    if (user.role !== 'USER') return UserRoleLabel[user.role];
    return user.atleta ? 'Atleta' : UserRoleLabel.USER;
}

export function YouHeader({ user }: { user: User }) {
    const place = [user.curso, campusName(user.campus)].filter(Boolean).join(', ');

    return (
        <View style={styles.row}>
            <Avatar initials={teamInitials(user.name)} size={sizes.avatarLarge} />
            <View style={styles.texts}>
                <Text variant="stateTitle" numberOfLines={2}>
                    {user.name}
                </Text>
                {place ? (
                    <Text variant="callout" color="textMuted" numberOfLines={1}>
                        {place}
                    </Text>
                ) : null}
                <View style={styles.badge}>
                    <Badge label={roleLabel(user)} tone={user.role === 'USER' ? 'neutral' : 'monitor'} />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s14,
        paddingTop: spacing.s24,
        paddingHorizontal: spacing.screen,
    },
    texts: {
        flex: 1,
        gap: spacing.s4,
    },
    badge: {
        flexDirection: 'row',
        marginTop: spacing.s2,
    },
});
