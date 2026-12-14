import { StyleSheet, View } from 'react-native';
import { Card, Icon, Text, type IconName } from '@/components/ui';
import { colors, spacing } from '@/theme';
import type { MatchPublicResponse } from '@/types/match';

const FACT_ICON = 20;

// "2 tempos de 20 min" / "Melhor de 3 sets".
function formatText(config: MatchPublicResponse['modality_configuration']): string | null {
    if (!config) return null;
    if (config.sets_to_win) return `Melhor de ${config.sets_to_win * 2 - 1} sets`;
    if (config.num_periods && config.period_duration_minutes) {
        const unit = config.num_periods === 1 ? 'tempo' : 'tempos';
        return `${config.num_periods} ${unit} de ${config.period_duration_minutes} min`;
    }
    return null;
}

export function MatchFacts({ match }: { match: MatchPublicResponse }) {
    const undefinedOpponent = !match.team1?.team_id || !match.team2?.team_id;
    const facts: { icon: IconName; text: string; soft?: boolean }[] = [];
    if (match.location) facts.push({ icon: 'location_on', text: match.location });
    if (undefinedOpponent) facts.push({ icon: 'hourglass_top', text: 'Adversário sai da fase de grupos', soft: true });
    else {
        const format = formatText(match.modality_configuration);
        if (format) facts.push({ icon: 'timer', text: format });
    }
    if (facts.length === 0) return null;

    return (
        <Card padding="none" style={styles.card}>
            {facts.map((fact, index) => (
                <View key={fact.icon} style={[styles.row, index > 0 && styles.divider]}>
                    <Icon name={fact.icon} size={FACT_ICON} color={colors.textMuted} />
                    <Text variant="bodyRegular" color={fact.soft ? 'textSoft' : 'text'} style={styles.text}>
                        {fact.text}
                    </Text>
                </View>
            ))}
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: spacing.s32,
        marginHorizontal: spacing.screen,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s12,
        paddingVertical: spacing.s14,
        paddingHorizontal: spacing.s16,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.cardDivider,
    },
    text: {
        flex: 1,
    },
});
