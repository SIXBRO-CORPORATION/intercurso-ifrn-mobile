import { useMemo } from 'react';
import { EmptyState, Screen } from '@/components/ui';
import { OfflineBanner, useConnectionNotice, useOpenMatch } from '@/features/match';
import { useMatchesInRange } from '@/hooks/useMatches';
import { useSeasonLive } from '@/hooks/useRealtime';
import { useActiveSeason } from '@/hooks/useSeasons';
import { friendlyErrorMessage, isNetworkError } from '@/utils/api-error-message';
import { campusToday, dayRange, formatLongDay } from '@/utils/campus-calendar';
import { useQuietRefresh } from '../../hooks/use-quiet-refresh';
import { DayHeading } from './day-heading';
import { FinishedSection } from './finished-section';
import { HomeHeader } from './home-header';
import { RegistrationSection } from './registration-section';
import { RestDaySection } from './rest-day-section';
import { TodaySection } from './today-section';
import { TodaySkeleton } from './today-skeleton';

// 1.2 Início: o que está rolando hoje. Muda com o status da temporada.
export function HomeScreen() {
    const seasonQuery = useActiveSeason();
    const season = seasonQuery.data;
    const inProgress = season?.status === 'IN_PROGRESS';
    // Data do aparelho: "Hoje" e a data aparecem antes de qualquer resposta da rede.
    const today = useMemo(() => campusToday(), []);

    const todayQuery = useMatchesInRange({ seasonId: season?.season_id ?? '', ...dayRange(today) }, inProgress);
    useSeasonLive(inProgress ? season?.season_id : undefined);
    const openMatch = useOpenMatch();
    const { refreshControl, refreshedAt } = useQuietRefresh();

    // Sem rede mas com dados na tela: mostra de quando são, e nada pode parecer ao vivo.
    const offline =
        (!!season && isNetworkError(seasonQuery.error)) || (!!todayQuery.data && isNetworkError(todayQuery.error));
    const notice = useConnectionNotice(offline, refreshedAt);

    const matches = todayQuery.data;
    const live = matches?.filter((match) => match.status === 'IN_PROGRESS') ?? [];
    const upcoming = matches?.filter((match) => match.status === 'SCHEDULED') ?? [];
    const count = matches?.length ?? 0;
    const todayTitle = `${formatLongDay(today)}${count > 0 ? ` (${count} ${count === 1 ? 'jogo' : 'jogos'})` : ''}`;

    return (
        <Screen refreshControl={refreshControl}>
            <HomeHeader seasonName={season?.name ?? null} />
            <OfflineBanner notice={notice} updatedAt={inProgress ? todayQuery.dataUpdatedAt : seasonQuery.dataUpdatedAt} />
            {inProgress && !matches && todayQuery.error ? (
                <>
                    <DayHeading title="Hoje" subtitle={formatLongDay(today)} />
                    <EmptyState
                        icon="wifi_off"
                        title="Não deu para carregar os jogos de hoje"
                        message={friendlyErrorMessage(todayQuery.error, 'Tente de novo em instantes.')}
                        action={{ label: 'Tentar de novo', onPress: () => todayQuery.refetch() }}
                    />
                </>
            ) : !season || (inProgress && !matches) ? (
                <>
                    <DayHeading title="Hoje" subtitle={formatLongDay(today)} />
                    <TodaySkeleton />
                </>
            ) : inProgress && (live.length > 0 || upcoming.length > 0) ? (
                <>
                    <DayHeading title="Hoje" subtitle={todayTitle} />
                    <TodaySection live={live} upcoming={upcoming} offline={offline} onOpenMatch={openMatch} />
                </>
            ) : inProgress ? (
                <>
                    <DayHeading title="Hoje" subtitle={todayTitle} />
                    <RestDaySection seasonId={season.season_id} today={today} playedToday={count > 0} onOpenMatch={openMatch} />
                </>
            ) : season.status === 'FINISHED' ? (
                <FinishedSection season={season} />
            ) : (
                <RegistrationSection season={season} />
            )}
        </Screen>
    );
}
