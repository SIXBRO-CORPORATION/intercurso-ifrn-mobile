import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Card, Icon, Skeleton, Text } from '@/components/ui';
import { useSeasonFinals, useSeasonMatchStats } from '@/hooks/useMatches';
import { colors, spacing } from '@/theme';
import type { SeasonSummary } from '@/types/season';
import { campusDayKey, campusToday, daysBetween } from '@/utils/campus-calendar';
import { ChampionRow } from './champion-row';
import { DayHeading } from './day-heading';
import { SectionHeading } from './section-heading';

const DAYS_PER_WEEK = 7;
const CHEVRON = 22;
const CHAMPIONS_SKELETON_HEIGHT = 240;

function summary(total: number, firstDate: string | null, finishedAt: string | null | undefined): string {
    const games = `${total} ${total === 1 ? 'jogo' : 'jogos'}`;
    if (!firstDate) return games;
    const end = finishedAt ? campusDayKey(finishedAt) : campusToday();
    const weeks = Math.max(1, Math.ceil((daysBetween(campusDayKey(firstDate), end) + 1) / DAYS_PER_WEEK));
    return `${games} em ${weeks} ${weeks === 1 ? 'semana' : 'semanas'}`;
}

// FINISHED: os campeões saem das finais encerradas (público). A retrospectiva é a porta do Fluxo 9.
export function FinishedSection({ season }: { season: SeasonSummary }) {
    const stats = useSeasonMatchStats(season.season_id);
    const finals = useSeasonFinals(season.season_id);
    // O filtro por tipo é recente no backend: conferir aqui evita mostrar jogo que não é final.
    const champions = finals.data?.filter((match) => match.match_type === 'FINAL' && match.winner_id);
    const year = season.year;

    return (
        <View>
            <DayHeading
                tone="status"
                title="Fim de temporada"
                subtitle={stats.data ? summary(stats.data.total, stats.data.firstDate, season.finished_at) : ' '}
            />
            {champions ? (
                champions.length > 0 && (
                    <>
                        <SectionHeading title="Campeões" spacingTop="md" />
                        {champions.map((final, index) => (
                            <ChampionRow key={final.match_id} final={final} divider={index > 0} />
                        ))}
                    </>
                )
            ) : finals.error ? null : (
                <Skeleton.Group>
                    <View style={styles.skeleton}>
                        <Skeleton.Block height={CHAMPIONS_SKELETON_HEIGHT} />
                    </View>
                </Skeleton.Group>
            )}
            {/* A retrospectiva é do Fluxo 9; por enquanto o card leva para Você. */}
            <Card padding="none" style={styles.retro} onPress={() => router.navigate('/you' as never)} accessibilityLabel={`Retrospectiva ${year}`}>
                <View style={styles.retroText}>
                    <Text variant="bodyStrong">Retrospectiva {year}</Text>
                    <Text variant="subtitle" color="textMuted">
                        Os números da temporada, prontos para compartilhar
                    </Text>
                </View>
                <Icon name="chevron_right" size={CHEVRON} color={colors.textMuted} />
            </Card>
        </View>
    );
}

const styles = StyleSheet.create({
    skeleton: {
        marginTop: spacing.s28,
        marginHorizontal: spacing.screen,
    },
    retro: {
        marginTop: spacing.s20,
        marginHorizontal: spacing.screen,
        paddingVertical: spacing.s16,
        paddingHorizontal: spacing.s18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s12,
    },
    retroText: {
        flex: 1,
        gap: spacing.s2,
    },
});
