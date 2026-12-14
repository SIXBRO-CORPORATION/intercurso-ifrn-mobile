import { MatchTypeLabel } from '@/types/enums';
import type { MatchType } from '@/types/enums';

type MatchContextSource = {
    modality_name?: string | null;
    group_name?: string | null;
    match_type: MatchType;
};

export function matchContext(match: MatchContextSource): string {
    const stage = match.group_name ?? (match.match_type === 'REGULAR' ? null : MatchTypeLabel[match.match_type]);
    return [match.modality_name, stage].filter(Boolean).join(', ');
}

export function matchMinute(clockSeconds: number): string {
    return `${Math.floor(Math.max(0, clockSeconds) / 60)}'`;
}

export function matchPeriodMinute(period: number, clockSeconds: number): string {
    return `${period}ºT ${matchMinute(clockSeconds)}`;
}

export function isLoser(winnerId: string | null | undefined, teamId: string | null | undefined): boolean {
    return !!winnerId && !!teamId && winnerId !== teamId;
}

function minutesSeconds(clockSeconds: number): string {
    const total = Math.max(0, Math.floor(clockSeconds));
    const minutes = String(Math.floor(total / 60)).padStart(2, '0');
    return `${minutes}:${String(total % 60).padStart(2, '0')}`;
}

export function matchPeriodClock(period: number, clockSeconds: number): string {
    return `${period}ºT ${minutesSeconds(clockSeconds)}`;
}

export function matchPausedAt(clockSeconds: number): string {
    return `Pausado em ${minutesSeconds(clockSeconds)}`;
}

export function matchClockAt(clockSeconds: number): string {
    return `às ${minutesSeconds(clockSeconds)} de jogo`;
}

export function eventMinute(clockSeconds: number): string {
    return `${String(Math.floor(Math.max(0, clockSeconds) / 60)).padStart(2, '0')}'`;
}
