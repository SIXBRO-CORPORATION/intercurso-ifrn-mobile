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

// Decide o destino da abertura (1.1): sem temporada ativa não há abas; sem rede e sem cache, a tela de
// reconexão. Enquanto carrega, as abas já aparecem: cada tela mostra o próprio skeleton.
export function SeasonGate({ children }: SeasonGateProps) {
    const { user } = useAuth();
    const { data: season, error, refetch } = useActiveSeason();

    // O monitor precisa das abas justamente para abrir a próxima temporada (M5).
    if (isMonitorOrAbove(user)) return children;

    const notFound = error instanceof ApiError && error.status === NOT_FOUND;
    // Rascunho ainda não é público: para quem abre o app, é como se não houvesse temporada.
    if (notFound || season?.status === 'DRAFT') return <NoSeasonScreen />;
    if (!season && isNetworkError(error)) return <OfflineScreen onRetry={refetch} />;

    return children;
}
