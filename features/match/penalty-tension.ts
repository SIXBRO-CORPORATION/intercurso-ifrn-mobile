import type { MatchPenaltyShootoutResponse } from '@/types/match';

const REGULATION_KICKS = 5;

type Side = 1 | 2;

function goals(kicks: MatchPenaltyShootoutResponse['team1']): number {
    return kicks.filter((kick) => kick.result === 'GOAL').length;
}

// Quem bate agora: quem tem menos cobranças; empatado, quem abriu a disputa.
export function nextKicker(shootout: MatchPenaltyShootoutResponse, firstKicker: Side): Side {
    const k1 = shootout.team1.length;
    const k2 = shootout.team2.length;
    if (k1 === k2) return firstKicker;
    return k1 < k2 ? 1 : 2;
}

// A frase de tensão da disputa, calculada pela grade (o backend não manda). Nula quando a próxima
// cobrança não decide nada sozinha.
export function penaltyTension(
    shootout: MatchPenaltyShootoutResponse,
    firstKicker: Side,
    team1Name: string,
    team2Name: string
): string | null {
    const next = nextKicker(shootout, firstKicker);
    const own = next === 1 ? shootout.team1 : shootout.team2;
    const other = next === 1 ? shootout.team2 : shootout.team1;
    const name = next === 1 ? team1Name : team2Name;
    const suddenDeath = own.length >= REGULATION_KICKS && other.length >= REGULATION_KICKS;

    // Cobranças que cada lado ainda tem depois desta (na morte súbita, só a da rodada).
    const ownLeft = suddenDeath ? 0 : Math.max(0, REGULATION_KICKS - own.length - 1);
    const otherLeft = suddenDeath ? (other.length > own.length ? 0 : 1) : Math.max(0, REGULATION_KICKS - other.length);

    if (goals(own) + ownLeft < goals(other)) return `${name} precisa marcar para seguir viva`;
    if (goals(own) + 1 > goals(other) + otherLeft) return `${name} vence se marcar`;
    return null;
}
