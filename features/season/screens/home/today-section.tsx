import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { LiveMatchCard, MatchRow } from '@/features/match';
import { spacing } from '@/theme';
import type { MatchListItemResponse } from '@/types/match-list';
import { SectionHeading } from './section-heading';

type TodaySectionProps = {
    live: MatchListItemResponse[];
    upcoming: MatchListItemResponse[];
    offline: boolean;
    onOpenMatch: (match: MatchListItemResponse) => void;
};

// Temporada em andamento, dia com jogos: o que está rolando agora e o que vem depois.
export function TodaySection({ live, upcoming, offline, onOpenMatch }: TodaySectionProps) {
    return (
        <View>
            {live.length > 0 && (
                <>
                    <View style={styles.liveHeading}>
                        <SectionHeading title="Ao vivo" dot={offline ? 'off' : 'live'} spacingTop="md" />
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cards}>
                        {live.map((match) => (
                            <LiveMatchCard key={match.match_id} match={match} offline={offline} onPress={onOpenMatch} />
                        ))}
                    </ScrollView>
                </>
            )}
            {upcoming.length > 0 && (
                <>
                    <SectionHeading
                        title="Próximos"
                        link={offline ? undefined : { label: 'Ver agenda', onPress: () => router.navigate('/games' as never) }}
                    />
                    {upcoming.map((match, index) => (
                        <MatchRow key={match.match_id} match={match} layout="home" divider={index > 0} onPress={onOpenMatch} />
                    ))}
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    liveHeading: {
        paddingBottom: spacing.s8,
    },
    cards: {
        gap: spacing.s10,
        paddingHorizontal: spacing.screen,
    },
});
