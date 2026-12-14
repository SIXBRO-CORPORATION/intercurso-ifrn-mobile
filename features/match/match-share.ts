import type { MatchHeroData } from './components/match-hero';
import { matchContext } from './match-labels';
import { relativeDayLabel } from './match-day';
import { formatCampusTime } from '@/utils/campus-time';

// Texto do compartilhar até o card de story existir (Fluxo 9).
export function matchShareText(match: MatchHeroData): string {
    const name1 = match.team1?.name ?? 'A definir';
    const name2 = match.team2?.name ?? 'A definir';
    const context = matchContext(match);
    if (match.status === 'SCHEDULED') {
        const when = match.scheduled_date
            ? `, ${relativeDayLabel(match.scheduled_date).toLowerCase()} às ${formatCampusTime(match.scheduled_date)}`
            : '';
        return `${name1} x ${name2} (${context})${when}. Intercurso IFRN`;
    }
    const score1 = match.team1?.sets_won ?? match.team1?.score ?? 0;
    const score2 = match.team2?.sets_won ?? match.team2?.score ?? 0;
    const status = match.status === 'IN_PROGRESS' ? 'ao vivo' : 'final';
    return `${name1} ${score1} x ${score2} ${name2} (${context}, ${status}). Intercurso IFRN`;
}
