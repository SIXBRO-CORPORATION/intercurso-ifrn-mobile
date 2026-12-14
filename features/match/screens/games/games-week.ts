import { addDays, daysBetween, type DayKey } from '@/utils/campus-calendar';

export const DAYS_PER_WEEK = 7;
// Hoje abre na terceira coluna da faixa, com dois dias para trás à vista.
const DAYS_BEFORE_TODAY = 2;
// Semanas alcançáveis arrastando a faixa para cada lado (uma temporada cabe com folga).
export const WEEKS_EACH_SIDE = 26;

function firstAnchor(today: DayKey): DayKey {
    return addDays(today, -DAYS_BEFORE_TODAY);
}

// Semana 0 é a de hoje; negativa para trás.
export function weekIndexOf(day: DayKey, today: DayKey): number {
    return Math.floor(daysBetween(firstAnchor(today), day) / DAYS_PER_WEEK);
}

export function weekDays(index: number, today: DayKey): DayKey[] {
    const start = addDays(firstAnchor(today), index * DAYS_PER_WEEK);
    return Array.from({ length: DAYS_PER_WEEK }, (_, offset) => addDays(start, offset));
}
