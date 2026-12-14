import { MatchTypeLabel } from '@/types/enums';
import type { MatchType } from '@/types/enums';

type MatchContextSource = {
    modality_name?: string | null;
    group_name?: string | null;
    match_type: MatchType;
};

// "Futsal, Grupo A" / "Futsal, Final". Partida comum de mata-mata fica só com a modalidade.
export function matchContext(match: MatchContextSource): string {
    const stage = match.group_name ?? (match.match_type === 'REGULAR' ? null : MatchTypeLabel[match.match_type]);
    return [match.modality_name, stage].filter(Boolean).join(', ');
}

// "14'" na lista; com o período, "2ºT 14'" no card ao vivo.
export function matchMinute(clockSeconds: number): string {
    return `${Math.floor(Math.max(0, clockSeconds) / 60)}'`;
}

export function matchPeriodMinute(period: number, clockSeconds: number): string {
    return `${period}ºT ${matchMinute(clockSeconds)}`;
}

// Quem perdeu fica em cinza; empate e jogo sem vencedor deixam os dois em branco.
export function isLoser(winnerId: string | null | undefined, teamId: string | null | undefined): boolean {
    return !!winnerId && !!teamId && winnerId !== teamId;
}
