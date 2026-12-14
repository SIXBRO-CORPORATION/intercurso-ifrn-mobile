import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';
import type { LiveChannelState } from '@/types/realtime';
import type { LivePause } from '../live-timeline';
import { isLoser, matchContext } from '../match-labels';
import { LiveClockLine } from './live-clock-line';
import { LiveHeroTeam } from './live-hero-team';
import { LiveScoreNumber } from './live-score-number';
import { LiveStatusPill } from './live-status-pill';
import type { MatchHeroData } from './match-hero';

type LiveHeroProps = {
    match: MatchHeroData;
    state: LiveChannelState;
    pause: LivePause;
    bump: 1 | 2 | null;
    reconnectedAt: number | null;
    // Vôlei e pênaltis trocam o que fica no centro e embaixo de cada time.
    score?: [number, number];
    clockLine?: ReactNode;
    teamFooters?: [ReactNode, ReactNode];
    context?: string;
    // Apito final com a tela aberta: quem perdeu vai para o cinza.
    winnerId?: string | null;
};

// 2.1 Topo da partida ao vivo: o placar é o maior elemento da tela.
export function LiveHero({ match, state, pause, bump, reconnectedAt, score, clockLine, teamFooters, context, winnerId }: LiveHeroProps) {
    const [score1, score2] = score ?? [match.team1?.score ?? 0, match.team2?.score ?? 0];
    const lost1 = isLoser(winnerId, match.team1?.team_id);
    const lost2 = isLoser(winnerId, match.team2?.team_id);

    return (
        <View style={styles.hero}>
            <Text variant="subtitle" color="textMuted" align="center">
                {context ?? matchContext(match)}
            </Text>
            <View style={styles.row}>
                <LiveHeroTeam name={match.team1?.name ?? null} dimmed={lost1} footer={teamFooters?.[0]} />
                <View style={styles.center}>
                    <View style={styles.score}>
                        <LiveScoreNumber value={score1} bumped={bump === 1} dimmed={lost1} />
                        <Text variant="scoreLiveSeparator" color="textDisabled">
                            x
                        </Text>
                        <LiveScoreNumber value={score2} bumped={bump === 2} dimmed={lost2} />
                    </View>
                    {clockLine ?? (
                        <LiveClockLine
                            state={state}
                            period={match.current_period}
                            clockSeconds={match.clock_seconds}
                            pause={pause}
                        />
                    )}
                    <LiveStatusPill state={state} reconnectedAt={reconnectedAt} />
                </View>
                <LiveHeroTeam name={match.team2?.name ?? null} dimmed={lost2} footer={teamFooters?.[1]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    hero: {
        alignItems: 'center',
        gap: spacing.s18,
        paddingTop: spacing.s8,
        paddingHorizontal: spacing.screen,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        alignSelf: 'stretch',
    },
    center: {
        alignItems: 'center',
        gap: spacing.s8,
        paddingHorizontal: spacing.s8,
    },
    score: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: spacing.s10,
    },
});
