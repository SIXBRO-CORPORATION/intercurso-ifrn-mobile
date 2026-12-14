import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';
import { MatchHero, type MatchHeroData } from '../../components/match-hero';
import { MatchTopBar } from '../../components/match-top-bar';
import { LiveTop } from './live-top';
import { MatchSkeleton } from './match-skeleton';

const noop = () => undefined;

export function MatchPreview({ match }: { match: MatchHeroData }) {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.preview, { paddingTop: insets.top }]}>
            <MatchTopBar onBack={noop} onShare={noop} />
            {match.status === 'IN_PROGRESS' ? (
                <LiveTop hero={match} match={undefined} state="connecting" bump={null} reconnectedAt={null} />
            ) : (
                <MatchHero match={match} />
            )}
            <MatchSkeleton />
        </View>
    );
}

const styles = StyleSheet.create({
    preview: {
        flex: 1,
        backgroundColor: colors.bg,
    },
});
