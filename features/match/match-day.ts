import { addDays, campusDayKey, campusToday, formatShortDay, startsIn } from '@/utils/campus-calendar';
import { formatCampusTime } from '@/utils/campus-time';

export function relativeDayLabel(isoDate: string, now: Date = new Date()): string {
    const day = campusDayKey(isoDate);
    const today = campusToday(now);
    if (day === today) return 'Hoje';
    if (day === addDays(today, 1)) return 'Amanhã';
    return formatShortDay(day);
}

export function scheduledSubtitle(isoDate: string, now: Date = new Date()): string {
    const label = relativeDayLabel(isoDate, now);
    return label === 'Hoje' ? `${label}, ${startsIn(isoDate, now)}` : label;
}

export function playedAt(isoDate: string, now: Date = new Date()): string {
    return `${relativeDayLabel(isoDate, now)} às ${formatCampusTime(isoDate)}`;
}
