import { formatIsoAtCampus } from '@/utils/campus-time';

// Dia do calendário do campus no formato YYYY-MM-DD. É a chave usada para agrupar jogos por dia,
// para a faixa de dias e para os parâmetros de rota: compara como texto e não carrega fuso.
export type DayKey = string;

const CAMPUS_OFFSET_MS = -3 * 60 * 60_000;
const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * MINUTE_MS;
const STARTS_NOW_MINUTES = 5;

const WEEKDAYS_SHORT = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];
const WEEKDAYS_LONG = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MONTHS_LONG = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];
const MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

const pad = (value: number) => String(value).padStart(2, '0');

function toKey(date: Date): DayKey {
    return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

// Meia-noite UTC do dia: só serve para contar dias e saber o dia da semana.
function keyToUtc(dayKey: DayKey): Date {
    const [year, month, day] = dayKey.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, day));
}

export function campusDayKey(isoDate: string): DayKey {
    return toKey(new Date(new Date(isoDate).getTime() + CAMPUS_OFFSET_MS));
}

export function campusToday(now: Date = new Date()): DayKey {
    return campusDayKey(now.toISOString());
}

export function addDays(dayKey: DayKey, delta: number): DayKey {
    return toKey(new Date(keyToUtc(dayKey).getTime() + delta * DAY_MS));
}

export function daysBetween(from: DayKey, to: DayKey): number {
    return Math.round((keyToUtc(to).getTime() - keyToUtc(from).getTime()) / DAY_MS);
}

export function dayRange(dayKey: DayKey): { dateFrom: string; dateTo: string } {
    const date = keyToUtc(dayKey);
    const [year, month, day] = [date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()];
    return {
        dateFrom: formatIsoAtCampus(year, month, day, '00:00:00', 0),
        dateTo: formatIsoAtCampus(year, month, day, '23:59:59', 999),
    };
}

export function dayOfMonth(dayKey: DayKey): number {
    return keyToUtc(dayKey).getUTCDate();
}

// "QUI"
export function weekdayShort(dayKey: DayKey): string {
    return WEEKDAYS_SHORT[keyToUtc(dayKey).getUTCDay()];
}

// "Segunda"
export function weekdayLong(dayKey: DayKey): string {
    return WEEKDAYS_LONG[keyToUtc(dayKey).getUTCDay()];
}

// "Sábado, 12 de dezembro"
export function formatLongDay(dayKey: DayKey): string {
    const date = keyToUtc(dayKey);
    return `${weekdayLong(dayKey)}, ${date.getUTCDate()} de ${MONTHS_LONG[date.getUTCMonth()]}`;
}

// "Segunda, 14 dez"
export function formatShortDay(dayKey: DayKey): string {
    const date = keyToUtc(dayKey);
    return `${weekdayLong(dayKey)}, ${date.getUTCDate()} ${MONTHS_SHORT[date.getUTCMonth()]}`;
}

// "20 de dezembro"
export function formatDayMonth(isoDate: string): string {
    const date = keyToUtc(campusDayKey(isoDate));
    return `${date.getUTCDate()} de ${MONTHS_LONG[date.getUTCMonth()]}`;
}

// "em 1h 20", "em 35 min" ou "começa já" nos últimos 5 minutos (e depois do horário, enquanto não começa).
export function startsIn(isoDate: string, now: Date = new Date()): string {
    const minutes = Math.ceil((new Date(isoDate).getTime() - now.getTime()) / MINUTE_MS);
    if (minutes <= STARTS_NOW_MINUTES) return 'começa já';
    if (minutes < 60) return `em ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return rest === 0 ? `em ${hours}h` : `em ${hours}h ${pad(rest)}`;
}

// Dias de calendário que faltam até a data (0 = é hoje).
export function daysLeft(isoDate: string, now: Date = new Date()): number {
    return Math.max(0, daysBetween(campusToday(now), campusDayKey(isoDate)));
}
