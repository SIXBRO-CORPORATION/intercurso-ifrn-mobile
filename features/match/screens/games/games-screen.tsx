import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { GestureDetector } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState, TAB_BAR_CONTENT_HEIGHT, Text } from '@/components/ui';
import { useMatchesInRange, useNextMatch } from '@/hooks/useMatches';
import { useModalities } from '@/hooks/useModalities';
import { useActiveSeason } from '@/hooks/useSeasons';
import { colors, spacing } from '@/theme';
import { friendlyErrorMessage, isNetworkError } from '@/utils/api-error-message';
import { addDays, campusDayKey, campusToday, dayRange, type DayKey } from '@/utils/campus-calendar';
import { useOpenMatch } from '../../hooks/use-open-match';
import { DayStrip } from './day-strip';
import { GamesEmpty } from './games-empty';
import { GamesList } from './games-list';
import { GamesSkeleton } from './games-skeleton';
import { weekDays, weekIndexOf } from './games-week';
import { ModalityChips } from './modality-chips';
import { useDaySwipe } from './use-day-swipe';

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
// Quanto de lista fica acima de "Agora" ao abrir: dá para ver o que acabou de acontecer.
const NOW_CONTEXT = 120;

// 1.3 Jogos: achar qualquer jogo por dia e modalidade.
export function GamesScreen({ initialDay }: { initialDay?: DayKey }) {
    const insets = useSafeAreaInsets();
    const seasonId = useActiveSeason().data?.season_id ?? '';
    const today = useMemo(() => campusToday(), []);
    const [selected, setSelected] = useState<DayKey>(initialDay && DAY_KEY.test(initialDay) ? initialDay : today);
    // O filtro é lembrado entre os dias.
    const [modalityId, setModalityId] = useState<string | null>(null);
    const scrollRef = useRef<ScrollView>(null);
    const scrolledToNow = useRef(false);

    // "Ver todos de <dia>" no Início: aplica e limpa o parâmetro, para o mesmo botão funcionar de novo.
    useEffect(() => {
        if (!initialDay) return;
        if (DAY_KEY.test(initialDay)) setSelected(initialDay);
        router.setParams({ day: undefined });
    }, [initialDay]);

    const modalities = useModalities(seasonId || undefined).data?.filter((modality) => modality.active) ?? [];
    const days = weekDays(weekIndexOf(selected, today), today);
    const week = useMatchesInRange({ seasonId, dateFrom: dayRange(days[0]).dateFrom, dateTo: dayRange(days[days.length - 1]).dateTo });
    const matches = week.data?.filter(
        (match) =>
            !!match.scheduled_date &&
            campusDayKey(match.scheduled_date) === selected &&
            (modalityId === null || match.modality_id === modalityId)
    );
    const empty = matches?.length === 0;
    const offline = !!week.data && isNetworkError(week.error);
    const next = useNextMatch(seasonId, dayRange(addDays(selected, 1)).dateFrom, modalityId ?? undefined, empty);
    const openMatch = useOpenMatch();

    const changeDay = useCallback((delta: 1 | -1) => setSelected((day) => addDays(day, delta)), []);
    const swipe = useDaySwipe(changeDay);

    const scrollToNow = useCallback(
        (y: number) => {
            if (selected !== today || scrolledToNow.current) return;
            scrolledToNow.current = true;
            scrollRef.current?.scrollTo({ y: Math.max(0, y - NOW_CONTEXT), animated: false });
        },
        [selected, today]
    );

    const modalityName = modalities.find((modality) => modality.modality_id === modalityId)?.name ?? null;

    return (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
            <Text variant="title" style={styles.title}>
                Jogos
            </Text>
            <DayStrip seasonId={seasonId} today={today} selected={selected} onSelect={setSelected} />
            <ModalityChips modalities={modalities} selectedId={modalityId} onSelect={setModalityId} />
            <GestureDetector gesture={swipe}>
                <ScrollView
                    ref={scrollRef}
                    style={styles.list}
                    contentContainerStyle={{ paddingBottom: TAB_BAR_CONTENT_HEIGHT + insets.bottom + spacing.s24 }}
                    showsVerticalScrollIndicator={false}
                >
                    {matches && matches.length > 0 ? (
                        <GamesList matches={matches} showNow={selected === today} offline={offline} onOpenMatch={openMatch} onNowLayout={scrollToNow} />
                    ) : empty ? (
                        <GamesEmpty
                            day={selected}
                            today={today}
                            modalityName={modalityName}
                            next={next.isPending || next.isError ? undefined : (next.data ?? null)}
                            onGoTo={setSelected}
                            onClearFilter={() => setModalityId(null)}
                        />
                    ) : week.error && !week.data ? (
                        <EmptyState
                            icon="wifi_off"
                            title="Não deu para carregar os jogos"
                            message={friendlyErrorMessage(week.error, 'Tente de novo em instantes.')}
                            action={{ label: 'Tentar de novo', onPress: () => week.refetch() }}
                        />
                    ) : (
                        <GamesSkeleton />
                    )}
                </ScrollView>
            </GestureDetector>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: colors.bg,
    },
    title: {
        paddingTop: spacing.s8,
        paddingHorizontal: spacing.screen,
    },
    list: {
        flex: 1,
    },
});
