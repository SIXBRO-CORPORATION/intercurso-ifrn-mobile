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

function minutesSeconds(clockSeconds: number): string {
    const total = Math.max(0, Math.floor(clockSeconds));
    const minutes = String(Math.floor(total / 60)).padStart(2, '0');
    return `${minutes}:${String(total % 60).padStart(2, '0')}`;
}

// Relógio da partida ao vivo: "2ºT 14:32".
export function matchPeriodClock(period: number, clockSeconds: number): string {
    return `${period}ºT ${minutesSeconds(clockSeconds)}`;
}

// Pausa no meio do tempo: "Pausado em 14:32".
export function matchPausedAt(clockSeconds: number): string {
    return `Pausado em ${minutesSeconds(clockSeconds)}`;
}

// Canal caído de vez: o relógio não pode parecer parado de verdade. "às 14:31 de jogo".
export function matchClockAt(clockSeconds: number): string {
    return `às ${minutesSeconds(clockSeconds)} de jogo`;
}

// Minuto do lance na linha do tempo ao vivo: "08'".
export function eventMinute(clockSeconds: number): string {
    return `${String(Math.floor(Math.max(0, clockSeconds) / 60)).padStart(2, '0')}'`;
}
