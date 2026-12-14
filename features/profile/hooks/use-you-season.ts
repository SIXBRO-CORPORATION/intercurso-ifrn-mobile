import { useActiveSeason } from '@/hooks/useSeasons';
import { useTeams } from '@/hooks/useTeams';
import type { TeamSummary } from '@/types/team';
import type { User } from '@/types/user';

export type YouSeason = {
    loading: boolean;
    firstSeason: boolean;
    registrationEnd: string | null;
    team: TeamSummary | null;
};

export function useYouSeason(user: User | null): YouSeason {
    const player = user?.role === 'USER';
    const season = useActiveSeason();
    const teams = useTeams(undefined, { enabled: player });

    if (!player) return { loading: false, firstSeason: false, registrationEnd: null, team: null };

    const all = teams.data ?? [];
    const seasonId = season.data?.season_id;
    const team = seasonId ? (all.find((item) => item.season_id === seasonId) ?? null) : null;
    const open = season.data?.status === 'REGISTRATION_OPEN';

    return {
        loading: teams.isPending || season.isPending,
        firstSeason: teams.isSuccess && all.length === 0,
        registrationEnd: open && !team ? (season.data?.registration_end_date ?? null) : null,
        team,
    };
}
