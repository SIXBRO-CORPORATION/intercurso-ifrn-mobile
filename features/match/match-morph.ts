import type { MatchListItemResponse } from '@/types/match-list';

// Onde a linha está. Início e Jogos ficam montados juntos e podem mostrar o mesmo jogo:
// cada superfície tem seu id, para a transformação sair (e voltar) da linha que foi tocada.
export type MatchSurface = 'home' | 'live' | 'games';

export function matchMorphId(matchId: string, surface: MatchSurface): string {
    return `${surface}:match-${matchId}`;
}

export function matchHref(matchId: string): string {
    return `/match/${matchId}`;
}

export type OpenMatch = (match: MatchListItemResponse, morphId: string) => void;
