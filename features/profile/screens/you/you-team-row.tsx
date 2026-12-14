import { StyleSheet, View } from 'react-native';
import { ListRow } from '@/components/ui';
import { TeamMark } from '@/features/match';
import { colors, radius, spacing } from '@/theme';
import { TeamStatusLabel } from '@/types/enums';
import type { TeamSummary } from '@/types/team';

export function YouTeamRow({ team }: { team: TeamSummary }) {
    const subtitle = [team.name, team.modality_name, TeamStatusLabel[team.status]].filter(Boolean).join(', ');

    return (
        <View style={styles.card}>
            <ListRow
                title="Minha equipe"
                subtitle={subtitle}
                leading={<TeamMark name={team.name} size="medium" />}
                trailing="chevron"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: spacing.s22,
        marginHorizontal: spacing.screen,
        borderRadius: radius.card,
        backgroundColor: colors.surface,
    },
});
