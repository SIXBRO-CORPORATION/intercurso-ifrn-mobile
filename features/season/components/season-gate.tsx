import type { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useActiveSeason } from '@/hooks/useSeasons';
import { ApiError } from '@/types/api';
import { isNetworkError } from '@/utils/api-error-message';
import { isMonitorOrAbove } from '@/utils/permissions';
import { NoSeasonScreen } from '../screens/no-season/no-season-screen';
import { OfflineScreen } from '../screens/offline/offline-screen';

type SeasonGateProps = {
    children: ReactNode;
};

const NOT_FOUND = 404;

export function SeasonGate({ children }: SeasonGateProps) {
    const { user } = useAuth();
    const { data: season, error, refetch } = useActiveSeason();

    if (isMonitorOrAbove(user)) return children;

    const notFound = error instanceof ApiError && error.status === NOT_FOUND;
    if (notFound || season?.status === 'DRAFT') return <NoSeasonScreen />;
    if (!season && isNetworkError(error)) return <OfflineScreen onRetry={refetch} />;

    return children;
}
