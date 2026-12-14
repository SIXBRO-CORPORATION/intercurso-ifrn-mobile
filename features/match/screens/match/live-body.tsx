import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';
import type { MatchPublicResponse, MatchTimelineEventResponse } from '@/types/match';
import type { LiveChannelState } from '@/types/realtime';
import { teamInitials } from '@/utils/team-initials';
import { CrowdedNotice } from '../../components/crowded-notice';
import { MatchTabs, type MatchTab } from '../../components/match-tabs';
import { PenaltyGrid } from '../../components/penalty-grid';
import { SetsTable } from '../../components/sets-table';
import { nextKicker, penaltyTension } from '../../penalty-tension';
import { LiveEventsSection } from './live-events-section';
import { LiveRostersSection } from './live-rosters-section';
import { VolleyPointsSection } from './volley-points-section';

type LiveBodyProps = {
    match: MatchPublicResponse;
    state: LiveChannelState;
    live: boolean;
    annulled: MatchTimelineEventResponse[];
    flashId: string | null;
    onLogin: () => void;
};

// Corpo da partida acompanhada ao vivo: Lances e Elencos (e a tabela de sets no vôlei).
export function LiveBody({ match, state, live, annulled, flashId, onLogin }: LiveBodyProps) {
    const [tab, setTab] = useState<MatchTab>('events');
    const volley = match.modality_configuration?.score_type === 'SETS';
    const shootout = match.penalty_shootout;
    const kicks = shootout ? shootout.team1.length + shootout.team2.length : 0;
    // Quem abriu a disputa: a primeira cobrança da linha do tempo.
    const firstPenalty = [...match.timeline]
        .filter((event) => event.event_type === 'PENALTY_GOAL' || event.event_type === 'PENALTY_MISS')
        .sort((a, b) => (a.created_at ?? '').localeCompare(b.created_at ?? ''))[0];
    const firstKicker = firstPenalty && firstPenalty.team_id === match.team2?.team_id ? 2 : 1;
    const shootoutLive = live && match.penalty_shootout_active;
    const team1Name = match.team1?.name ?? 'A definir';
    const team2Name = match.team2?.name ?? 'A definir';

    return (
        <>
            {volley && (
                <SetsTable
                    sets={match.sets}
                    team1Id={match.team1?.team_id}
                    team1Initials={teamInitials(team1Name)}
                    team2Initials={teamInitials(team2Name)}
                    current={live ? { number: match.sets.length + 1, team1: match.team1?.score ?? 0, team2: match.team2?.score ?? 0 } : null}
                />
            )}
            {shootout && (shootoutLive || kicks > 0) && (
                <PenaltyGrid
                    team1={shootout.team1}
                    team2={shootout.team2}
                    team1Initials={teamInitials(team1Name)}
                    team2Initials={teamInitials(team2Name)}
                    next={shootoutLive ? nextKicker(shootout, firstKicker) : null}
                    tension={shootoutLive ? penaltyTension(shootout, firstKicker, team1Name, team2Name) : null}
                />
            )}
            <MatchTabs value={tab} onChange={setTab} style={(volley || kicks > 0 || shootoutLive) && styles.afterTable} />
            {live && state === 'crowded' && <CrowdedNotice onLogin={onLogin} />}
            {tab === 'rosters' ? (
                <LiveRostersSection match={match} annulled={annulled} />
            ) : volley ? (
                <VolleyPointsSection match={match} annulled={annulled} flashId={flashId} />
            ) : (
                <LiveEventsSection match={match} annulled={annulled} flashId={flashId} />
            )}
        </>
    );
}

const styles = StyleSheet.create({
    afterTable: {
        marginTop: spacing.s16,
    },
});
