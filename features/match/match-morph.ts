import type { MatchListItemResponse } from '@/types/match-list';

export type MatchSurface = 'home' | 'live' | 'games';

export function matchMorphId(matchId: string, surface: MatchSurface): string {
    return `${surface}:match-${matchId}`;
}

export function matchNotifyMorphId(matchId: string): string {
    return `notify:match-${matchId}`;
}

export function matchHref(matchId: string): string {
    return `/match/${matchId}`;
}

export type OpenMatch = (match: MatchListItemResponse, morphId: string) => void;
