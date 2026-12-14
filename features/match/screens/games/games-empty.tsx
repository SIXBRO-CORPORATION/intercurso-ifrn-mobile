import { StyleSheet, View } from 'react-native';
import { Icon, Pressable, Text } from '@/components/ui';
import { colors, spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { addDays, campusDayKey, dayOfMonth, weekdayLong, type DayKey } from '@/utils/campus-calendar';
import { formatCampusTime } from '@/utils/campus-time';

type GamesEmptyProps = {
    day: DayKey;
    today: DayKey;
    modalityName: string | null;
    // undefined = ainda procurando; null = não há próximo jogo.
    next: MatchListItemResponse | null | undefined;
    onGoTo: (day: DayKey) => void;
    onClearFilter: () => void;
};

const ARROW = 18;

// "no domingo" / "no sábado" / "na segunda"; hoje é "hoje".
function onDay(day: DayKey, today: DayKey): string {
    if (day === today) return 'hoje';
    const name = weekdayLong(day).toLowerCase();
    return name === 'domingo' || name === 'sábado' ? `no ${name}` : `na ${name}`;
}

// Toda tela vazia aponta para um próximo passo concreto.
export function GamesEmpty({ day, today, modalityName, next, onGoTo, onClearFilter }: GamesEmptyProps) {
    const title = modalityName ? `Nenhum jogo de ${modalityName} ${onDay(day, today)}` : `Nenhum jogo ${onDay(day, today)}`;
    const nextDay = next?.scheduled_date ? campusDayKey(next.scheduled_date) : null;
    const nextName = nextDay ? weekdayLong(nextDay).toLowerCase() : '';
    // Dia seguinte basta pelo nome; mais longe, o número ajuda ("quarta, 16").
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

function PillButton({ label, arrow = false, onPress }: { label: string; arrow?: boolean; onPress: () => void }) {
    return (
        <Pressable onPress={onPress} haptic="press" accessibilityRole="button" hitSlop={HIT_SLOP} style={styles.pill}>
            <Text variant="callout">{label}</Text>
            {arrow ? <Icon name="arrow_forward" size={ARROW} /> : null}
        </Pressable>
    );
}

const EMPTY_TOP = 120;
const PILL_HEIGHT = 40;
// 40 de altura + 2 de cada lado = alvo mínimo de 44.
const HIT_SLOP = 2;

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
    pill: {
        height: PILL_HEIGHT,
        borderRadius: PILL_HEIGHT / 2,
        paddingHorizontal: spacing.s18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s4,
        backgroundColor: colors.field,
    },
});
