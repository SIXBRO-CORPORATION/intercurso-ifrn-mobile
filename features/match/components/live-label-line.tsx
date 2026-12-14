import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';
import type { LiveChannelState } from '@/types/realtime';

// Linha sem relógio embaixo do placar ("2º set", "Pênaltis 4 x 3"), verde enquanto o canal está vivo.
export function LiveLabelLine({ state, label }: { state: LiveChannelState; label: string }) {
    const alive = state === 'open' || state === 'crowded';
    return (
        <View style={styles.line}>
            <View style={[styles.dot, alive ? styles.dotLive : styles.dotOff]} />
            <Text variant="subtitleStrong" color={alive ? 'live' : 'textFaint'}>
                {label}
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
