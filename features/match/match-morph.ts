// Mesmo id dos dois lados da transformação: a linha tocada e a tela da partida que nasce dela.
export function matchMorphId(matchId: string): string {
    return `match-${matchId}`;
}

export function matchHref(matchId: string): string {
    return `/match/${matchId}`;
}
