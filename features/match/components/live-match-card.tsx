import { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { MorphSource } from '@/components/motion';
import { Pressable, Text } from '@/components/ui';
import { colors, motion, radius, sizes, spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { useLiveClock } from '../hooks/use-live-clock';
import { matchContext, matchPeriodMinute } from '../match-labels';
import { matchMorphId, type OpenMatch } from '../match-morph';
import { LiveScore } from './live-score';
import { TeamMark } from './team-mark';

const GLOW_MS = 1000;

type LiveMatchCardProps = {
    match: MatchListItemResponse;
    // Sem sinal nada pode parecer ao vivo: relógio vira "Pausado" e o verde sai.
    offline: boolean;
    onPress: OpenMatch;
};

export function LiveMatchCard({ match, offline, onPress }: LiveMatchCardProps) {
    const morphId = matchMorphId(match.match_id, 'live');
    const clock = useLiveClock(match.clock_seconds, !offline && match.clock_running);
    const glow = useSharedValue(0);

    const flash = useCallback(() => {
        glow.value = withSequence(
            withTiming(1, { duration: motion.duration.fast }),
            withTiming(0, { duration: GLOW_MS - motion.duration.fast })
        );
    }, [glow]);

    const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

    return (
        <MorphSource id={morphId} style={styles.source}>
            <Pressable onPress={() => onPress(match, morphId)} haptic="none" accessibilityRole="button" style={styles.card}>
                <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.glow, glowStyle]} />
                <View style={styles.header}>
                    <Text variant="caption" color="textMuted" numberOfLines={1} style={styles.context}>
                        {matchContext(match)}
                    </Text>
                    {offline ? (
                        <Text variant="captionStrong" color="textMuted">
                            Pausado
                        </Text>
                    ) : (
                        <Text variant="captionStrong" color="live" tabular>
                            {matchPeriodMinute(match.current_period, clock)}
                        </Text>
                    )}
                </View>
                {[match.team1, match.team2].map((team, index) => (
                    <View key={team?.team_id ?? index} style={styles.team}>
                        <TeamMark name={team?.name ?? null} />
                        <Text variant="body" numberOfLines={1} style={styles.teamName}>
                            {team?.name ?? 'A definir'}
                        </Text>
                        <LiveScore value={team?.sets_won ?? team?.score ?? 0} onIncrease={offline ? undefined : flash} />
                    </View>
                ))}
            </Pressable>
        </MorphSource>
    );
}

const styles = StyleSheet.create({
    source: {
        width: sizes.liveCard,
        flexShrink: 0,
    },
    card: {
        gap: spacing.s10,
        paddingTop: spacing.s12,
        paddingHorizontal: spacing.s14,
        paddingBottom: spacing.s14,
        borderRadius: radius.card,
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },
    glow: {
        backgroundColor: colors.liveHalo,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: spacing.s8,
    },
    context: {
        flex: 1,
    },
    team: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s10,
    },
    teamName: {
        flex: 1,
    },
});
