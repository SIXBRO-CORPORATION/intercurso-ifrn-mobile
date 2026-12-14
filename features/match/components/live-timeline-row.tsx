import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Icon, Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import type { LiveEvent } from '../live-timeline';
import { eventMinute } from '../match-labels';

const ICON_COLUMN = 22;
const MINUTE_COLUMN = 40;
const MINUTE_MIN_WIDTH = 28;
const GOAL_ICON = 20;
const CARD = { width: 10, height: 14 };
const FLASH_IN_MS = 150;
const FLASH_OUT_MS = 1200;
const AXIS_WIDTH = 1;
const POINT_DOT = 7;

type LiveTimelineRowProps = {
    event: LiveEvent;
    side: 'left' | 'right';
    flash: boolean;
    playerName: string;
};

function eventSubtitle(event: LiveEvent): string {
    if (event.annulled) {
        if (event.event_type === 'GOAL') return 'Gol anulado';
        return event.event_type === 'POINT' ? 'Ponto anulado' : 'Lance anulado';
    }
    switch (event.event_type) {
        case 'GOAL':
            return `Gol, ${event.after}`;
        case 'POINT':
            return `Ponto, ${event.after}`;
        case 'PENALTY_GOAL':
            return `Pênalti convertido, ${event.after}`;
        case 'PENALTY_MISS':
            return 'Pênalti perdido';
        case 'CARD_YELLOW':
            return 'Cartão amarelo';
        case 'CARD_RED':
            return 'Cartão vermelho';
        case 'EXPULSION':
            return 'Expulsão';
        default:
            return '';
    }
}

function EventGlyph({ event }: { event: LiveEvent }) {
    if (event.event_type === 'CARD_YELLOW' || event.event_type === 'CARD_RED') {
        return <View style={[styles.card, event.event_type === 'CARD_RED' ? styles.red : styles.yellow]} />;
    }
    const icon = event.event_type === 'PENALTY_MISS' ? 'close' : event.event_type === 'POINT' ? 'sports_volleyball' : 'sports_soccer';
    return <Icon name={icon} size={GOAL_ICON} color={event.annulled ? colors.textDisabled : colors.text} />;
}

// Um lance em duas colunas: o time da esquerda à esquerda do minuto, o da direita à direita.
export function LiveTimelineRow({ event, side, flash, playerName }: LiveTimelineRowProps) {
    const glow = useSharedValue(flash ? 1 : 0);

    useEffect(() => {
        glow.value = withTiming(flash ? 1 : 0, { duration: flash ? FLASH_IN_MS : FLASH_OUT_MS });
    }, [flash, glow]);

    const rowStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(glow.value, [0, 1], [colors.liveFlashClear, colors.liveFlash]),
    }));
    const minuteStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(glow.value, [0, 1], [colors.bg, colors.liveFlashMinute]),
    }));

    const text = (
        <View style={[styles.text, side === 'left' ? styles.textLeft : styles.textRight]}>
            <Text
                variant={event.annulled ? 'bodyMedium' : 'body'}
                color={event.annulled ? 'textFaint' : 'text'}
                numberOfLines={1}
                style={event.annulled && styles.struck}
            >
                {playerName}
            </Text>
            <Text variant="caption" color="textFaint" numberOfLines={1}>
                {eventSubtitle(event)}
            </Text>
        </View>
    );
    const glyph = (
        <View style={styles.icon}>
            <EventGlyph event={event} />
        </View>
    );
    const empty = <View style={styles.icon} />;

    return (
        <Animated.View style={[styles.row, rowStyle]}>
            <View style={styles.axis} />
            {side === 'left' ? text : <View style={styles.text} />}
            {side === 'left' ? glyph : empty}
            <View style={styles.minuteColumn}>
                {/* Vôlei não tem relógio: no lugar do minuto, um ponto no eixo. */}
                {event.event_type === 'POINT' ? (
                    <View style={styles.pointDot} />
                ) : (
                    <Animated.View style={[styles.minute, minuteStyle]}>
                        <Text variant="subtitleStrong" color="textMuted" tabular align="center">
                            {eventMinute(event.clock_seconds)}
                        </Text>
                    </Animated.View>
                )}
            </View>
            {side === 'right' ? glyph : empty}
            {side === 'right' ? text : <View style={styles.text} />}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s6,
        paddingVertical: spacing.s10,
        paddingHorizontal: spacing.s16,
    },
    axis: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '50%',
        width: AXIS_WIDTH,
        backgroundColor: colors.divider,
    },
    text: {
        flex: 1,
        minWidth: 0,
    },
    textLeft: {
        alignItems: 'flex-end',
    },
    textRight: {
        alignItems: 'flex-start',
    },
    struck: {
        textDecorationLine: 'line-through',
    },
    icon: {
        width: ICON_COLUMN,
        alignItems: 'center',
    },
    minuteColumn: {
        width: MINUTE_COLUMN,
        alignItems: 'center',
    },
    minute: {
        minWidth: MINUTE_MIN_WIDTH,
        paddingVertical: spacing.s2,
    },
    pointDot: {
        width: POINT_DOT,
        height: POINT_DOT,
        borderRadius: POINT_DOT / 2,
        backgroundColor: colors.textDisabled,
    },
    card: {
        width: CARD.width,
        height: CARD.height,
        borderRadius: radius.r2,
    },
    yellow: {
        backgroundColor: colors.cardYellow,
    },
    red: {
        backgroundColor: colors.danger,
    },
});
