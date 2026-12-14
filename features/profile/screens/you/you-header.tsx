import { StyleSheet, View } from 'react-native';
import { Avatar, Badge, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';
import { UserRoleLabel } from '@/types/enums';
import type { User } from '@/types/user';
import { campusName } from '@/utils/campus-label';
import { displayName } from '@/utils/person-name';
import { teamInitials } from '@/utils/team-initials';
import { YouFirstSeasonPill } from './you-first-season-pill';

function roleLabel(user: User): string {
    if (user.role !== 'USER') return UserRoleLabel[user.role];
    return user.atleta ? 'Atleta' : UserRoleLabel.USER;
}

export function YouHeader({ user, firstSeason }: { user: User; firstSeason: boolean }) {
    const place = [user.curso, campusName(user.campus)].filter(Boolean).join(', ');

    return (
        <View style={styles.header}>
            <View style={styles.avatar}>
                <Avatar initials={teamInitials(user.name)} size={sizes.avatarProfile} />
            </View>
            <Text variant="profileName" numberOfLines={2} style={styles.name}>
                {displayName(user.name)}
            </Text>
            <View style={styles.meta}>
                {place ? (
                    <Text variant="footnote" color="textMuted" numberOfLines={1} style={styles.place}>
                        {place}
                    </Text>
                ) : null}
                <Badge label={roleLabel(user)} tone={user.role === 'USER' ? 'neutral' : 'monitor'} />
            </View>
            {firstSeason && <YouFirstSeasonPill />}
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        paddingTop: spacing.s10,
        paddingHorizontal: spacing.screen,
    },
    avatar: {
        borderRadius: sizes.avatarProfile / 2,
        borderWidth: sizes.avatarRing,
        borderColor: colors.borderStrong,
    },
    name: {
        marginTop: spacing.s14,
        textAlign: 'center',
    },
    meta: {
        marginTop: spacing.s4,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s8,
        maxWidth: '100%',
    },
    place: {
        flexShrink: 1,
    },
});
