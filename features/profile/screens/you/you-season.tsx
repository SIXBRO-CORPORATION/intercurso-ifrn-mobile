import { router } from 'expo-router';
import type { YouSeason as YouSeasonData } from '../../hooks/use-you-season';
import { YouInviteCard } from './you-invite-card';
import { YouSeasonSkeleton } from './you-season-skeleton';
import { YouTeamRow } from './you-team-row';

export function YouSeason({ season }: { season: YouSeasonData }) {
    const openHome = () => router.navigate('/home' as never);

    if (season.loading) return <YouSeasonSkeleton />;
    if (season.team) return <YouTeamRow team={season.team} />;
    if (season.registrationEnd) {
        return <YouInviteCard registrationEnd={season.registrationEnd} onModalities={openHome} onCreateTeam={openHome} />;
    }
    return null;
}
