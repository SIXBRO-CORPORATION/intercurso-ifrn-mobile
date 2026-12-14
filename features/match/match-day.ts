import { addDays, campusDayKey, campusToday, formatShortDay, startsIn } from '@/utils/campus-calendar';
import { formatCampusTime } from '@/utils/campus-time';

// "Hoje", "Amanhã" ou "Segunda, 14 dez".
export function relativeDayLabel(isoDate: string, now: Date = new Date()): string {
    const day = campusDayKey(isoDate);
    const today = campusToday(now);
    if (day === today) return 'Hoje';
    if (day === addDays(today, 1)) return 'Amanhã';
    return formatShortDay(day);
}

// Embaixo do horário de uma partida agendada: "Hoje, em 1h 20" no dia do jogo, senão só o dia.
export function scheduledSubtitle(isoDate: string, now: Date = new Date()): string {
    const label = relativeDayLabel(isoDate, now);
    return label === 'Hoje' ? `${label}, ${startsIn(isoDate, now)}` : label;
}

// "Hoje às 10:30" no contexto da partida encerrada.
export function playedAt(isoDate: string, now: Date = new Date()): string {
    return `${relativeDayLabel(isoDate, now)} às ${formatCampusTime(isoDate)}`;
}
