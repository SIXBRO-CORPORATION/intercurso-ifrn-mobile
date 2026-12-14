import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Pressable, Text } from '@/components/ui';
import { spacing } from '@/theme';
import type { MatchPublicResponse, MatchTimelineEventResponse } from '@/types/match';
import { LiveTimelineRow } from '../../components/live-timeline-row';
import { TimelineHeader } from '../../components/timeline-header';
import { withRunningScore, type LiveEvent } from '../../live-timeline';

type VolleyPointsSectionProps = {
    match: MatchPublicResponse;
    annulled: MatchTimelineEventResponse[];
    flashId: string | null;
};

// 2.3 Lances do vôlei: o set em jogo ponto a ponto; sets fechados recolhidos, porque ponto a ponto vira ruído.
export function VolleyPointsSection({ match, annulled, flashId }: VolleyPointsSectionProps) {
    const [opened, setOpened] = useState<ReadonlySet<number>>(new Set());
    const players = new Map([...match.team1_players, ...match.team2_players].map((player) => [player.user_id, player.name]));
    const points = withRunningScore(match.timeline, annulled, match.team1?.team_id).filter((e) => e.event_type === 'POINT');
    const currentSet = match.status === 'IN_PROGRESS' ? match.sets.length + 1 : null;
    const pointsOf = (set: number) => points.filter((event) => event.period === set).reverse();

    const toggle = (set: number) =>
        setOpened((current) => {
            const next = new Set(current);
            if (next.has(set)) next.delete(set);
            else next.add(set);
            return next;
        });

    const row = (event: LiveEvent) => (
        <LiveTimelineRow
            key={event.event_id}
            event={event}
            side={event.team_id === match.team1?.team_id ? 'left' : 'right'}
            flash={event.event_id === flashId}
            playerName={(event.player_id && players.get(event.player_id)) || 'Jogador'}
        />
    );

    return (
        <View style={styles.list}>
            {currentSet !== null && (
                <>
                    <TimelineHeader label={`${currentSet}º set`} />
                    {pointsOf(currentSet).map(row)}
                </>
            )}
            {[...match.sets].reverse().map((set) => {
                const setPoints = pointsOf(set.set_number);
                const open = opened.has(set.set_number);
                return (
                    <View key={set.set_number}>
                        <TimelineHeader label={`${set.set_number}º set, ${set.team1_points} x ${set.team2_points}`} />
                        {setPoints.length > 0 && (
                            <Pressable onPress={() => toggle(set.set_number)} scale={false} accessibilityRole="button" style={styles.toggle}>
                                <Text variant="callout" color="textMuted">
                                    {open ? 'Esconder os pontos' : `Ver os ${setPoints.length} pontos`}
                                </Text>
                            </Pressable>
                        )}
                        {open && setPoints.map(row)}
                    </View>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    list: {
        paddingTop: spacing.s8,
    },
    toggle: {
        paddingVertical: spacing.s10,
        paddingHorizontal: spacing.screen,
    },
});
