import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, sizes, spacing, type ColorToken } from '@/theme';
import type { LiveChannelState } from '@/types/realtime';
import { useLiveClock } from '../hooks/use-live-clock';
import type { LivePause } from '../live-timeline';
import { matchClockAt, matchPausedAt, matchPeriodClock, matchPeriodMinute } from '../match-labels';

type LiveClockLineProps = {
    state: LiveChannelState;
    period: number;
    clockSeconds: number;
    pause: LivePause;
};

// Ponto do canal + relógio. Verde só com o relógio correndo e o canal vivo (ou a consulta de 15 s);
// canal caído congela no último valor confirmado e tudo fica cinza.
export function LiveClockLine({ state, period, clockSeconds, pause }: LiveClockLineProps) {
    const alive = state === 'open' || state === 'crowded';
    const clock = useLiveClock(clockSeconds, alive && pause === null);

    let text: string;
    let color: ColorToken;
    if (state === 'connecting') {
        text = matchPeriodMinute(period, clockSeconds);
        color = 'textFaint';
    } else if (state === 'failed') {
        text = matchClockAt(clockSeconds);
        color = 'textFaint';
    } else if (!alive) {
        text = matchPeriodClock(period, clockSeconds);
        color = 'textFaint';
    } else if (pause === 'interval') {
        text = 'Intervalo';
        color = 'text';
    } else if (pause === 'paused') {
        text = matchPausedAt(clockSeconds);
        color = 'text';
    } else {
        text = matchPeriodClock(period, clock);
        color = 'live';
    }

    return (
        <View style={styles.line}>
            <View style={[styles.dot, alive ? styles.dotLive : styles.dotOff]} />
            <Text variant="subtitleStrong" color={color} tabular>
                {text}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    line: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s6,
    },
    dot: {
        width: sizes.channelDot,
        height: sizes.channelDot,
        borderRadius: sizes.channelDot / 2,
    },
    dotLive: {
        backgroundColor: colors.live,
    },
    dotOff: {
        backgroundColor: colors.textDisabled,
    },
});
