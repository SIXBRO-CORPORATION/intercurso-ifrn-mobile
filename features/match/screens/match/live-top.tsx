import { Text } from '@/components/ui';
import type { MatchPublicResponse } from '@/types/match';
import type { LiveChannelState } from '@/types/realtime';
import { LiveHero } from '../../components/live-hero';
import { LiveLabelLine } from '../../components/live-label-line';
import type { MatchHeroData } from '../../components/match-hero';
import { SetDots } from '../../components/set-dots';
import { livePause } from '../../live-timeline';
import { matchContext } from '../../match-labels';

const DEFAULT_SETS_TO_WIN = 2;

type LiveTopProps = {
    hero: MatchHeroData;
    match: MatchPublicResponse | undefined;
    state: LiveChannelState;
    bump: 1 | 2 | null;
    reconnectedAt: number | null;
};

function penaltyGoals(match: MatchPublicResponse, side: 'team1' | 'team2'): number {
    return match[side]?.penalty_score ?? match.penalty_shootout?.[side]?.filter((kick) => kick.result === 'GOAL').length ?? 0;
}

// Escolhe o topo ao vivo: relógio (futsal, handebol), sets (vôlei), pênaltis ou o apito final.
export function LiveTop({ hero, match, state, bump, reconnectedAt }: LiveTopProps) {
    const finished = match?.status === 'FINISHED';
    const volley = match?.modality_configuration?.score_type === 'SETS';
    const setsToWin = match?.modality_configuration?.sets_to_win ?? DEFAULT_SETS_TO_WIN;
    const score: [number, number] | undefined =
        volley && finished && match ? [match.team1?.sets_won ?? 0, match.team2?.sets_won ?? 0] : undefined;

    let clockLine;
    if (finished) {
        clockLine = (
            <Text variant="subtitleStrong" color="textMuted">
                Fim de jogo
            </Text>
        );
    } else if (match?.penalty_shootout_active) {
        clockLine = <LiveLabelLine state={state} label={`Pênaltis ${penaltyGoals(match, 'team1')} x ${penaltyGoals(match, 'team2')}`} />;
    } else if (volley && match) {
        clockLine = <LiveLabelLine state={state} label={`${match.sets.length + 1}º set`} />;
    }

    return (
        <LiveHero
            match={hero}
            state={state}
            bump={finished ? null : bump}
            reconnectedAt={reconnectedAt}
            pause={livePause(hero.clock_running, match?.timeline ?? [])}
            score={score}
            clockLine={clockLine}
            winnerId={finished ? match?.winner_id : undefined}
            context={volley ? `${matchContext(hero)}, melhor de ${setsToWin * 2 - 1}` : undefined}
            teamFooters={
                volley && match
                    ? [
                          <SetDots key="1" won={match.team1?.sets_won ?? 0} total={setsToWin} />,
                          <SetDots key="2" won={match.team2?.sets_won ?? 0} total={setsToWin} />,
                      ]
                    : undefined
            }
        />
    );
}
