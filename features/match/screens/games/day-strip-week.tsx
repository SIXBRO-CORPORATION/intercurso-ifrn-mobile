import { memo, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useMatchesInRange } from '@/hooks/useMatches';
import { spacing } from '@/theme';
import { campusDayKey, dayRange, type DayKey } from '@/utils/campus-calendar';
import { DayCell } from './day-cell';

type DayStripWeekProps = {
    seasonId: string;
    days: DayKey[];
    today: DayKey;
    selected: DayKey;
    width: number;
    onSelect: (day: DayKey) => void;
};

// Uma semana da faixa. A query é a mesma da lista do dia (mesma chave), então os pontinhos não custam outra ida.
export const DayStripWeek = memo(function DayStripWeek({ seasonId, days, today, selected, width, onSelect }: DayStripWeekProps) {
    const { data } = useMatchesInRange({
        seasonId,
        dateFrom: dayRange(days[0]).dateFrom,
        dateTo: dayRange(days[days.length - 1]).dateTo,
    });
    const daysWithGames = useMemo(
        () => (data ? new Set(data.flatMap((match) => (match.scheduled_date ? [campusDayKey(match.scheduled_date)] : []))) : null),
        [data]
    );

    return (
        <View style={[styles.week, { width }]}>
            {days.map((day) => (
                <DayCell
                    key={day}
                    day={day}
                    isToday={day === today}
                    selected={day === selected}
                    hasGames={daysWithGames ? daysWithGames.has(day) : undefined}
                    onSelect={onSelect}
                />
            ))}
        </View>
    );
});

const styles = StyleSheet.create({
    week: {
        flexDirection: 'row',
        paddingHorizontal: spacing.s12,
    },
});
