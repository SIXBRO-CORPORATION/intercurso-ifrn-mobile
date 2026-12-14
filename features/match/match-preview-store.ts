import type { MatchHeroData } from './components/match-hero';

type MatchOrigin = { preview: MatchHeroData; morphId: string };

// A linha tocada entrega o que já sabe para a tela da partida (o topo aparece antes do GET)
// e de onde ela saiu (o voltar encolhe até a mesma linha).
const origins = new Map<string, MatchOrigin>();

export function rememberMatchOrigin(matchId: string, origin: MatchOrigin) {
    origins.set(matchId, origin);
}

export function matchPreview(matchId: string): MatchHeroData | undefined {
    return origins.get(matchId)?.preview;
}

export function matchOriginMorphId(matchId: string): string | undefined {
    return origins.get(matchId)?.morphId;
}
