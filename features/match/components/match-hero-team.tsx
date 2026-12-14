import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';
import { TeamMark } from './team-mark';

type MatchHeroTeamProps = {
    name: string | null;
    // Quem venceu em branco e mais forte; quem perdeu em cinza. Sem troféu nem cor.
    outcome: 'won' | 'lost' | 'none';
};

export function MatchHeroTeam({ name, outcome }: MatchHeroTeamProps) {
    const muted = name === null || outcome === 'lost';
    return (
        <View style={styles.team}>
            <TeamMark name={name} size="large" dimmed={outcome === 'lost'} />
            <Text
                variant={muted ? 'bodyMedium' : outcome === 'won' ? 'bodyStrong' : 'body'}
                color={muted ? 'textMuted' : 'text'}
                align="center"
                numberOfLines={2}
            >
                {name ?? 'A definir'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    team: {
        flex: 1,
        alignItems: 'center',
        gap: spacing.s10,
        paddingHorizontal: spacing.s4,
    },
});
