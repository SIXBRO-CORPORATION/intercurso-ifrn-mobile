import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Pressable, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';
import { dayOfMonth, weekdayShort, type DayKey } from '@/utils/campus-calendar';

type DayCellProps = {
    day: DayKey;
    isToday: boolean;
    selected: boolean;
    hasGames: boolean | undefined;
    onSelect: (day: DayKey) => void;
};

export const DayCell = memo(function DayCell({ day, isToday, selected, hasGames, onSelect }: DayCellProps) {
    const empty = hasGames === false;
    return (
        <Pressable
            onPress={() => onSelect(day)}
            haptic="select"
            scale={false}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={isToday ? 'Hoje' : `${weekdayShort(day)} ${dayOfMonth(day)}`}
            style={styles.cell}
        >
            <Text variant={isToday ? 'badge' : 'weekday'} color={isToday ? 'text' : 'textFaint'}>
                {isToday ? 'HOJE' : weekdayShort(day)}
            </Text>
            <View style={[styles.circle, selected && styles.circleSelected]}>
                <Text
                    variant={selected || isToday ? 'dayNumberStrong' : 'dayNumber'}
                    color={selected ? 'onLight' : empty ? 'textDisabled' : 'textMuted'}
                    tabular
                >
                    {dayOfMonth(day)}
                </Text>
            </View>
            <View style={[styles.dot, hasGames && (isToday ? styles.dotToday : styles.dotOn)]} />
        </Pressable>
    );
});

const styles = StyleSheet.create({
    cell: {
        flex: 1,
        alignItems: 'center',
        gap: spacing.s4,
    },
    circle: {
        width: sizes.dayCircle,
        height: sizes.dayCircle,
        borderRadius: sizes.dayCircle / 2,
        // Android drops the radius when the background is added after the first render; keep one from the start.
        backgroundColor: colors.transparent,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleSelected: {
        backgroundColor: colors.text,
    },
    dot: {
        width: sizes.dot,
        height: sizes.dot,
        borderRadius: sizes.dot / 2,
    },
    dotOn: {
        backgroundColor: colors.textDisabled,
    },
    dotToday: {
        backgroundColor: colors.live,
    },
});
