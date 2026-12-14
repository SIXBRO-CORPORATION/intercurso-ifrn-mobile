import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Pressable, Text } from '@/components/ui';
import { colors, spacing } from '@/theme';
import type { MatchPublicResponse, MatchTimelineEventResponse } from '@/types/match';
import { LiveRosterRow } from '../../components/live-roster-row';
import { playerLiveStats } from '../../live-roster-stats';
import { withRunningScore } from '../../live-timeline';

const CAPTAIN_ROLE = 'CAPTAIN';
const UNDERLINE = 2;
const UNDERLINE_GAP = 6;

type LiveRostersSectionProps = {
    match: MatchPublicResponse;
    annulled: MatchTimelineEventResponse[];
};

// 2.2 Elencos: quem está em quadra e quem já marcou. Só nome e papel, nunca matrícula.
export function LiveRostersSection({ match, annulled }: LiveRostersSectionProps) {
    const [side, setSide] = useState<1 | 2>(1);
    const stats = playerLiveStats(withRunningScore(match.timeline, annulled, match.team1?.team_id));
    const players = side === 1 ? match.team1_players : match.team2_players;
    const teams = [
        { key: 1 as const, label: match.team1?.name ?? 'A definir' },
        { key: 2 as const, label: match.team2?.name ?? 'A definir' },
    ];

    return (
        <View>
            <View style={styles.switcher} accessibilityRole="tablist">
                {teams.map((team) => {
                    const active = team.key === side;
                    return (
                        <Pressable
                            key={team.key}
                            onPress={() => setSide(team.key)}
                            haptic="select"
                            scale={false}
                            accessibilityRole="tab"
                            accessibilityState={{ selected: active }}
                            style={[styles.team, active && styles.teamActive]}
                        >
                            <Text variant={active ? 'bodyStrong' : 'body'} color={active ? 'text' : 'textFaint'} numberOfLines={1}>
                                {team.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>
            {players.length === 0 ? (
                <Text variant="bodyRegular" color="textMuted" style={styles.empty}>
                    Elenco ainda não divulgado.
                </Text>
            ) : (
                players.map((player, index) => (
                    <LiveRosterRow
                        key={player.user_id}
                        name={player.name}
                        captain={player.role === CAPTAIN_ROLE}
                        stats={stats.get(player.user_id)}
                        divider={index > 0}
                    />
                ))
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    switcher: {
        flexDirection: 'row',
        gap: spacing.s20,
        paddingTop: spacing.s20,
        paddingBottom: spacing.s4,
        paddingHorizontal: spacing.screen,
    },
    team: {
        flexShrink: 1,
        paddingBottom: UNDERLINE_GAP,
        borderBottomWidth: UNDERLINE,
        borderBottomColor: colors.transparent,
    },
    teamActive: {
        borderBottomColor: colors.text,
    },
    empty: {
        paddingTop: spacing.s12,
        paddingHorizontal: spacing.screen,
    },
});
