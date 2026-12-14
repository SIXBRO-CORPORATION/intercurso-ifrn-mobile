import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { addDays, campusDayKey, dayOfMonth, weekdayLong, type DayKey } from '@/utils/campus-calendar';
import { formatCampusTime } from '@/utils/campus-time';
import { PillButton } from './pill-button';

type GamesEmptyProps = {
    day: DayKey;
    today: DayKey;
    modalityName: string | null;
    next: MatchListItemResponse | null | undefined;
    onGoTo: (day: DayKey) => void;
    onClearFilter: () => void;
};

function onDay(day: DayKey, today: DayKey): string {
    if (day === today) return 'hoje';
    const name = weekdayLong(day).toLowerCase();
    return name === 'domingo' || name === 'sábado' ? `no ${name}` : `na ${name}`;
}

export function GamesEmpty({ day, today, modalityName, next, onGoTo, onClearFilter }: GamesEmptyProps) {
    const title = modalityName ? `Nenhum jogo de ${modalityName} ${onDay(day, today)}` : `Nenhum jogo ${onDay(day, today)}`;
    const nextDay = next?.scheduled_date ? campusDayKey(next.scheduled_date) : null;
    const nextName = nextDay ? weekdayLong(nextDay).toLowerCase() : '';
    const nextLabel = nextDay && nextDay !== addDays(day, 1) ? `${nextName}, ${dayOfMonth(nextDay)}` : nextName;

    return (
        <View style={styles.empty}>
            <Text variant="section" align="center">
                {title}
            </Text>
            <Text variant="callout" color="textMuted" align="center">
                {next === undefined
                    ? ' '
                    : nextDay && next?.scheduled_date
                      ? `O próximo é ${nextLabel}, às ${formatCampusTime(next.scheduled_date)}.`
                      : 'Nenhum jogo marcado depois deste dia.'}
            </Text>
            <View style={styles.actions}>
                {modalityName ? <PillButton label="Ver todas" onPress={onClearFilter} /> : null}
                {nextDay ? (
                    <PillButton label={`Ir para ${nextName}`} arrow={!modalityName} onPress={() => onGoTo(nextDay)} />
                ) : null}
            </View>
        </View>
    );
}

const EMPTY_TOP = 120;

const styles = StyleSheet.create({
    empty: {
        alignItems: 'center',
        gap: spacing.s8,
        paddingTop: EMPTY_TOP,
        paddingHorizontal: spacing.s40,
    },
    actions: {
        flexDirection: 'row',
        gap: spacing.s8,
        marginTop: spacing.s12,
    },
});
