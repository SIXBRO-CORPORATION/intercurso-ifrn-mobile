import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { formatCampusTime } from '@/utils/campus-time';
import { useLiveClock } from '../hooks/use-live-clock';
import { isLoser, matchContext, matchPeriodMinute } from '../match-labels';
import { playedAt, scheduledSubtitle } from '../match-day';
import { MatchHeroTeam } from './match-hero-team';

// O topo da partida só usa o que a linha da lista já tem: por isso aparece na hora, durante a transformação.
export type MatchHeroData = Pick<
    MatchListItemResponse,
    | 'modality_name'
    | 'group_name'
    | 'match_type'
    | 'status'
    | 'scheduled_date'
    | 'team1'
    | 'team2'
    | 'winner_id'
    | 'clock_seconds'
    | 'clock_running'
    | 'current_period'
>;

function teamScore(team: MatchHeroData['team1']): number {
    return team?.sets_won ?? team?.score ?? 0;
}

// offline: o placar é de antes da queda; relógio parado e nada verde.
export function MatchHero({ match, offline = false }: { match: MatchHeroData; offline?: boolean }) {
    const finished = match.status === 'FINISHED';
    const live = match.status === 'IN_PROGRESS' && !offline;
    const clock = useLiveClock(match.clock_seconds, live && match.clock_running);
    const team1 = match.team1 ?? null;
    const team2 = match.team2 ?? null;
    const loser1 = finished && isLoser(match.winner_id, team1?.team_id);
    const loser2 = finished && isLoser(match.winner_id, team2?.team_id);

    const context =
        finished && match.scheduled_date ? `${matchContext(match)}. ${playedAt(match.scheduled_date)}` : matchContext(match);

    return (
        <View style={styles.hero}>
            <Text variant="subtitle" color="textMuted" align="center">
                {context}
            </Text>
            <View style={styles.row}>
                <MatchHeroTeam name={team1?.name ?? null} outcome={finished ? (loser1 ? 'lost' : 'won') : 'none'} />
                <View style={styles.center}>
                    {match.status === 'SCHEDULED' ? (
                        <Text variant="title" tabular>
                            {match.scheduled_date ? formatCampusTime(match.scheduled_date) : '--:--'}
                        </Text>
                    ) : (
                        <Text variant="scoreHero" color={live ? 'live' : 'text'}>
                            <Text variant="scoreHero" color={live ? 'live' : loser1 ? 'textMuted' : 'text'}>
                                {teamScore(team1)}
                            </Text>
                            {' x '}
                            <Text variant="scoreHero" color={live ? 'live' : loser2 ? 'textMuted' : 'text'}>
                                {teamScore(team2)}
                            </Text>
                        </Text>
                    )}
                    <Text variant="subtitle" color={live ? 'live' : 'textMuted'} tabular>
                        {match.status === 'IN_PROGRESS'
                            ? matchPeriodMinute(match.current_period, clock)
                            : finished
                              ? 'Encerrada'
                              : match.scheduled_date
                                ? scheduledSubtitle(match.scheduled_date)
                                : 'Sem horário'}
                    </Text>
                </View>
                <MatchHeroTeam name={team2?.name ?? null} outcome={finished ? (loser2 ? 'lost' : 'won') : 'none'} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    hero: {
        alignItems: 'center',
        gap: spacing.s22,
        paddingTop: spacing.s16,
        paddingHorizontal: spacing.screen,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'stretch',
    },
    center: {
        alignItems: 'center',
        gap: spacing.s2,
    },
});
