import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { MorphSource } from '@/components/motion';
import { Pressable, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { formatCampusTime } from '@/utils/campus-time';
import { useLiveClock } from '../hooks/use-live-clock';
import { isLoser, matchContext, matchMinute } from '../match-labels';
import { matchMorphId, type OpenMatch } from '../match-morph';
import { MatchRowScores } from './match-row-scores';
import { MatchRowTeam } from './match-row-team';

type MatchRowProps = {
    match: MatchListItemResponse;
    // home: "Próximos" do Início (hora grande, contexto embaixo). games: lista do dia (placar à direita).
    layout: 'home' | 'games';
    divider?: boolean;
    // Sem conexão: relógio parado e nada verde.
    offline?: boolean;
    onPress: OpenMatch;
};

// A linha é a origem da transformação: tocar faz ela crescer até virar a partida.
export const MatchRow = memo(function MatchRow({ match, layout, divider = false, offline = false, onPress }: MatchRowProps) {
    const morphId = matchMorphId(match.match_id, layout);
    const team1 = match.team1 ?? null;
    const team2 = match.team2 ?? null;
    const showScores = layout === 'games' && match.status !== 'SCHEDULED';
    const caption = layout === 'home' ? [matchContext(match), match.location].filter(Boolean).join(' · ') : null;

    return (
        <MorphSource id={morphId}>
            <Pressable
                onPress={() => onPress(match, morphId)}
                haptic="none"
                accessibilityRole="button"
                accessibilityLabel={`${team1?.name ?? 'A definir'} contra ${team2?.name ?? 'A definir'}`}
                style={[styles.row, layout === 'home' ? styles.homeRow : styles.gamesRow, divider && styles.divider]}
            >
                <View style={styles.timeColumn}>
                    {layout === 'home' ? (
                        <Text variant="bodyStrong" tabular>
                            {match.scheduled_date ? formatCampusTime(match.scheduled_date) : '--:--'}
                        </Text>
                    ) : (
                        <GamesTime match={match} offline={offline} />
                    )}
                </View>
                <View style={[styles.teams, layout === 'home' ? styles.teamsHome : styles.teamsGames]}>
                    <MatchRowTeam name={team1?.name ?? null} dimmed={showScores && isLoser(match.winner_id, team1?.team_id)} />
                    <MatchRowTeam name={team2?.name ?? null} dimmed={showScores && isLoser(match.winner_id, team2?.team_id)} />
                    {caption ? (
                        <Text variant="caption" color="textFaint" numberOfLines={1} style={styles.caption}>
                            {caption}
                        </Text>
                    ) : null}
                </View>
                {showScores && <MatchRowScores match={match} offline={offline} />}
            </Pressable>
        </MorphSource>
    );
});

function GamesTime({ match, offline }: { match: MatchListItemResponse; offline: boolean }) {
    const clock = useLiveClock(match.clock_seconds, !offline && match.status === 'IN_PROGRESS' && match.clock_running);
    const label =
        match.status === 'FINISHED'
            ? 'Fim'
            : match.status === 'IN_PROGRESS'
              ? matchMinute(clock)
              : match.scheduled_date
                ? formatCampusTime(match.scheduled_date)
                : '--:--';
    const color = match.status === 'FINISHED' ? 'textFaint' : match.status === 'IN_PROGRESS' ? (offline ? 'textMuted' : 'live') : 'text';

    return (
        <>
            <Text variant="rowTime" color={color}>
                {label}
            </Text>
            {match.modality_name ? (
                <Text variant="meta" color="textFaint" numberOfLines={1}>
                    {match.modality_name}
                </Text>
            ) : null}
        </>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        columnGap: spacing.s12,
        paddingHorizontal: spacing.screen,
        backgroundColor: colors.bg,
    },
    homeRow: {
        paddingVertical: spacing.s12,
    },
    gamesRow: {
        paddingVertical: spacing.s10,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.hairline,
    },
    timeColumn: {
        width: sizes.rowTimeColumn,
        gap: spacing.s2,
    },
    teams: {
        flex: 1,
        minWidth: 0,
    },
    teamsHome: {
        gap: spacing.s2,
    },
    teamsGames: {
        gap: spacing.s4,
    },
    caption: {
        marginTop: spacing.s2,
    },
});
