import type { MatchPublicResponse } from '@/types/match';
import type { LiveChannelState } from '@/types/realtime';
import { LiveHero } from '../../components/live-hero';
import type { MatchHeroData } from '../../components/match-hero';
import { SetDots } from '../../components/set-dots';
import { VolleySetLine } from '../../components/volley-set-line';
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

// Escolhe o topo ao vivo pela modalidade: relógio (futsal, handebol) ou sets (vôlei).
export function LiveTop({ hero, match, state, bump, reconnectedAt }: LiveTopProps) {
    const common = { match: hero, state, bump, reconnectedAt, pause: livePause(hero.clock_running, match?.timeline ?? []) };

    if (match?.modality_configuration?.score_type === 'SETS') {
        const setsToWin = match.modality_configuration.sets_to_win ?? DEFAULT_SETS_TO_WIN;
        return (
            <LiveHero
                {...common}
                context={`${matchContext(hero)}, melhor de ${setsToWin * 2 - 1}`}
                clockLine={<VolleySetLine state={state} setNumber={match.sets.length + 1} />}
                teamFooters={[
                    <SetDots key="1" won={match.team1?.sets_won ?? 0} total={setsToWin} />,
                    <SetDots key="2" won={match.team2?.sets_won ?? 0} total={setsToWin} />,
                ]}
            />
        );
    }
    return <LiveHero {...common} />;
}
