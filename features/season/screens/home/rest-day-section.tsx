import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Button, Card, Skeleton, Text } from '@/components/ui';
import { MatchRow } from '@/features/match';
import { useMatchesInRange, useNextMatch } from '@/hooks/useMatches';
import { spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { addDays, campusDayKey, dayRange, formatShortDay, weekdayLong, type DayKey } from '@/utils/campus-calendar';
import { SectionHeading } from './section-heading';

const PREVIEW_ROWS = 2;
const PREVIEW_SKELETON_HEIGHT = 136;

type RestDaySectionProps = {
    seasonId: string;
    today: DayKey;
    // O dia teve jogos, mas todos já acabaram: não é descanso, é fim de expediente.
    playedToday: boolean;
    onOpenMatch: (match: MatchListItemResponse) => void;
};

// O Início nunca fica vazio de verdade: puxa o próximo dia com jogos, com os primeiros horários.
export function RestDaySection({ seasonId, today, playedToday, onOpenMatch }: RestDaySectionProps) {
    const tomorrow = addDays(today, 1);
    const next = useNextMatch(seasonId, dayRange(tomorrow).dateFrom);
    const nextDay = next.data?.scheduled_date ? campusDayKey(next.data.scheduled_date) : null;
    const dayMatches = useMatchesInRange({ seasonId, ...dayRange(nextDay ?? tomorrow) }, !!nextDay);

    const comeback = !nextDay
        ? 'Nenhum jogo marcado por enquanto.'
        : nextDay === tomorrow
          ? 'Os jogos voltam amanhã.'
          : `Os jogos voltam ${weekdayLong(nextDay).toLowerCase()}.`;

    return (
        <View>
            <Card padding="none" style={styles.card}>
                <Text variant="section">{playedToday ? 'Jogos de hoje encerrados' : 'Dia de descanso'}</Text>
                <Text variant="callout" color="textMuted">
                    {next.isPending ? ' ' : comeback}
                </Text>
            </Card>
            {nextDay && (
                <>
                    <SectionHeading
                        title={formatShortDay(nextDay)}
                        spacingTop="md"
                        link={
                            dayMatches.data
                                ? { label: `${dayMatches.data.length} ${dayMatches.data.length === 1 ? 'jogo' : 'jogos'}`, onPress: () => openDay(nextDay) }
                                : undefined
                        }
                    />
                    {dayMatches.data ? (
                        dayMatches.data
                            .slice(0, PREVIEW_ROWS)
                            .map((match, index) => (
                                <MatchRow key={match.match_id} match={match} layout="home" divider={index > 0} onPress={onOpenMatch} />
                            ))
                    ) : (
                        <Skeleton.Group>
                            <View style={styles.previewSkeleton}>
                                <Skeleton.Block height={PREVIEW_SKELETON_HEIGHT} />
                            </View>
                        </Skeleton.Group>
                    )}
                    <Button
                        label={`Ver todos de ${weekdayLong(nextDay).toLowerCase()}`}
                        variant="secondary"
                        onPress={() => openDay(nextDay)}
                        style={styles.seeAll}
                    />
                </>
            )}
        </View>
    );
}

function openDay(day: DayKey) {
    router.navigate({ pathname: '/games', params: { day } } as never);
}

const styles = StyleSheet.create({
    card: {
        marginTop: spacing.s24,
        marginHorizontal: spacing.screen,
        padding: spacing.s18,
        gap: spacing.s4,
    },
    previewSkeleton: {
        marginHorizontal: spacing.screen,
    },
    seeAll: {
        marginTop: spacing.s8,
        marginHorizontal: spacing.screen,
    },
});
