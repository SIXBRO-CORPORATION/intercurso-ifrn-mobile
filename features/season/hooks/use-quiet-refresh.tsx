import { useCallback, useState } from 'react';
import { RefreshControl } from 'react-native';
import { useQueryClient } from '@tanstack/react-query';
import { colors } from '@/theme';
import { queryKeys } from '@/utils/query-keys';

const HIDDEN_SPINNER = [colors.transparent];

// Puxar para atualizar sem spinner: a resposta é a faixa "Atualizado agora" (refreshedAt muda ao terminar).
export function useQuietRefresh() {
    const queryClient = useQueryClient();
    const [refreshing, setRefreshing] = useState(false);
    const [refreshedAt, setRefreshedAt] = useState(0);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await Promise.allSettled([
            queryClient.refetchQueries({ queryKey: queryKeys.seasons.all, type: 'active' }),
            queryClient.refetchQueries({ queryKey: queryKeys.matches.all, type: 'active' }),
            queryClient.refetchQueries({ queryKey: queryKeys.modalities.all, type: 'active' }),
        ]);
        setRefreshing(false);
        setRefreshedAt(Date.now());
    }, [queryClient]);

    const refreshControl = (
        <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={HIDDEN_SPINNER}
            tintColor={colors.transparent}
            progressBackgroundColor={colors.transparent}
        />
    );

    return { refreshControl, refreshedAt };
}
