import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';
import type { MatchPublicResponse, MatchTimelineEventResponse } from '@/types/match';
import type { LiveChannelState } from '@/types/realtime';
import { teamInitials } from '@/utils/team-initials';
import { CrowdedNotice } from '../../components/crowded-notice';
import { MatchTabs, type MatchTab } from '../../components/match-tabs';
import { SetsTable } from '../../components/sets-table';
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

    return (
        <>
            {volley && (
                <SetsTable
                    sets={match.sets}
                    team1Id={match.team1?.team_id}
                    team1Initials={teamInitials(match.team1?.name ?? '?')}
                    team2Initials={teamInitials(match.team2?.name ?? '?')}
                    current={live ? { number: match.sets.length + 1, team1: match.team1?.score ?? 0, team2: match.team2?.score ?? 0 } : null}
                />
            )}
            <MatchTabs value={tab} onChange={setTab} style={volley && styles.afterTable} />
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
