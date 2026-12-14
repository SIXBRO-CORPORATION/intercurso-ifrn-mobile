import type { MatchHeroData } from './components/match-hero';

// A linha tocada entrega o que já sabe para a tela da partida, que mostra o topo antes do GET responder.
const previews = new Map<string, MatchHeroData>();

export function rememberMatchPreview(matchId: string, match: MatchHeroData) {
    previews.set(matchId, match);
}

export function matchPreview(matchId: string): MatchHeroData | undefined {
    return previews.get(matchId);
}
