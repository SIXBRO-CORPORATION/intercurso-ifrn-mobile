import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { matchService } from '@/services/match.service';
import { queryKeys } from '@/utils/query-keys';
import type { MatchCardRequest, MatchGoalRequest, MatchPenaltyKickRequest } from '@/types/match';
import type { MatchListFilters } from '@/types/match-list';

export const MATCH_LIST_PAGE_SIZE = 20;

export function useMatchList(filters: MatchListFilters, enabled: boolean) {
    return useInfiniteQuery({
        queryKey: queryKeys.matches.list(filters),
        queryFn: ({ pageParam, signal }) =>
            matchService.listMatches(filters, pageParam, MATCH_LIST_PAGE_SIZE, signal),
        initialPageParam: 1,
        getNextPageParam: (lastPage) =>
            lastPage.page * lastPage.size < lastPage.total ? lastPage.page + 1 : undefined,
        enabled,
    });
}

export function useMatchDetails(matchId: string | undefined) {
    return useQuery({
        queryKey: queryKeys.matches.detail(matchId ?? ''),
        queryFn: ({ signal }) => matchService.getMatchState(matchId as string, signal),
        enabled: !!matchId,
    });
}

interface MatchIdVariables {
    matchId: string;
}

interface RegisterGoalVariables extends MatchIdVariables {
    request: MatchGoalRequest;
}

interface RegisterCardVariables extends MatchIdVariables {
    request: MatchCardRequest;
}

interface RegisterPenaltyKickVariables extends MatchIdVariables {
    request: MatchPenaltyKickRequest;
}

interface DeleteMatchEventVariables extends MatchIdVariables {
    eventId: string;
}

export function useStartMatch() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.startMatch(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useRegisterGoal() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId, request }: RegisterGoalVariables) =>
            matchService.registerGoal(matchId, request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useRegisterCard() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId, request }: RegisterCardVariables) =>
            matchService.registerCard(matchId, request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function usePauseClock() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.pauseClock(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useResumeClock() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.resumeClock(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useEndPeriod() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.endPeriod(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useStartPeriod() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.startPeriod(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useEndSet() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.endSet(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useFinishMatch() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.finishMatch(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useStartPenaltyShootout() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.startPenaltyShootout(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useRegisterPenaltyKick() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId, request }: RegisterPenaltyKickVariables) =>
            matchService.registerPenaltyKick(matchId, request),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useEndPenaltyShootout() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.endPenaltyShootout(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useUndoLastMatchEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId }: MatchIdVariables) => matchService.undoLastEvent(matchId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

export function useDeleteMatchEvent() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ matchId, eventId }: DeleteMatchEventVariables) =>
            matchService.deleteEvent(matchId, eventId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.matches.all });
            queryClient.invalidateQueries({ queryKey: queryKeys.brackets.all });
        },
    });
}

const RANGE_PAGE_SIZE = 100;

// Um dia ou uma semana de jogos numa página só: a tela agrupa e filtra no aparelho.
export function useMatchesInRange(filters: MatchListFilters, enabled = true) {
    return useQuery({
        queryKey: queryKeys.matches.range(filters),
        queryFn: async ({ signal }) => (await matchService.listMatches(filters, 1, RANGE_PAGE_SIZE, signal)).items,
        enabled: enabled && !!filters.seasonId,
    });
}

// Primeiro jogo a partir de `after` (a lista do servidor já vem em ordem cronológica).
export function useNextMatch(seasonId: string | undefined, after: string, modalityId?: string, enabled = true) {
    const filters: MatchListFilters = { seasonId: seasonId ?? '', dateFrom: after, modalityId };
    return useQuery({
        queryKey: queryKeys.matches.range({ ...filters, status: 'SCHEDULED' }),
        queryFn: async ({ signal }) =>
            (await matchService.listMatches({ ...filters, status: 'SCHEDULED' }, 1, 1, signal)).items[0] ?? null,
        enabled: enabled && !!seasonId,
    });
}

export function useSeasonFinals(seasonId: string | undefined) {
    return useMatchesInRange({ seasonId: seasonId ?? '', matchType: 'FINAL', status: 'FINISHED' }, !!seasonId);
}

// "42 jogos em 3 semanas": quantos jogos terminaram e quando foi o primeiro (a lista vem em ordem cronológica).
export function useSeasonMatchStats(seasonId: string | undefined) {
    const filters: MatchListFilters = { seasonId: seasonId ?? '', status: 'FINISHED' };
    return useQuery({
        queryKey: [...queryKeys.matches.range(filters), 'stats'] as const,
        queryFn: async ({ signal }) => {
            const page = await matchService.listMatches(filters, 1, 1, signal);
            return { total: page.total, firstDate: page.items[0]?.scheduled_date ?? null };
        },
        enabled: !!seasonId,
    });
}
