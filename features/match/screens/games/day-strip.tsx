import { useCallback, useEffect, useMemo, useRef } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, type ListRenderItem } from 'react-native';
import { spacing } from '@/theme';
import type { DayKey } from '@/utils/campus-calendar';
import { DayStripWeek } from './day-strip-week';
import { WEEKS_EACH_SIDE, weekDays, weekIndexOf } from './games-week';

type DayStripProps = {
    seasonId: string;
    today: DayKey;
    selected: DayKey;
    onSelect: (day: DayKey) => void;
};

const WEEKS = Array.from({ length: WEEKS_EACH_SIDE * 2 + 1 }, (_, position) => position - WEEKS_EACH_SIDE);

// A faixa é calculada no aparelho e responde ao toque na hora; arrastar para o lado troca de semana.
export function DayStrip({ seasonId, today, selected, onSelect }: DayStripProps) {
    const { width } = useWindowDimensions();
    const listRef = useRef<FlatList<number>>(null);
    const selectedWeek = weekIndexOf(selected, today);
    const position = Math.min(Math.max(selectedWeek + WEEKS_EACH_SIDE, 0), WEEKS.length - 1);

    // Trocar de dia pela lista (arrasto) pode cruzar a semana: a faixa acompanha.
    useEffect(() => {
        listRef.current?.scrollToIndex({ index: position, animated: true });
    }, [position]);

    const renderItem: ListRenderItem<number> = useCallback(
        ({ item }) => (
            <DayStripWeek
                seasonId={seasonId}
                days={weekDays(item, today)}
                today={today}
                selected={selected}
                width={width}
                onSelect={onSelect}
            />
        ),
        [onSelect, seasonId, selected, today, width]
    );

    const getItemLayout = useMemo(
        () => (_: ArrayLike<number> | null | undefined, index: number) => ({ length: width, offset: width * index, index }),
        [width]
    );

    return (
        <FlatList
            ref={listRef}
            data={WEEKS}
            keyExtractor={String}
            renderItem={renderItem}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            initialScrollIndex={position}
            getItemLayout={getItemLayout}
            windowSize={3}
            initialNumToRender={1}
            extraData={selected}
            style={styles.strip}
        />
    );
}

const styles = StyleSheet.create({
    strip: {
        flexGrow: 0,
        paddingTop: spacing.s16,
    },
});
