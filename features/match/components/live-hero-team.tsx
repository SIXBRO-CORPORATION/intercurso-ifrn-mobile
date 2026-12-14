import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';
import { TeamMark } from './team-mark';

type LiveHeroTeamProps = {
    name: string | null;
    dimmed?: boolean;
    // Embaixo do nome: sets vencidos no vôlei.
    footer?: ReactNode;
};

export function LiveHeroTeam({ name, dimmed = false, footer }: LiveHeroTeamProps) {
    return (
        <View style={styles.team}>
            <TeamMark name={name} size="live" dimmed={dimmed} />
            <Text variant="callout" color={dimmed || name === null ? 'textMuted' : 'text'} align="center" numberOfLines={2}>
                {name ?? 'A definir'}
            </Text>
            {footer}
        </View>
    );
}

const styles = StyleSheet.create({
    team: {
        flex: 1,
        alignItems: 'center',
        gap: spacing.s8,
        paddingTop: spacing.s4,
    },
});
