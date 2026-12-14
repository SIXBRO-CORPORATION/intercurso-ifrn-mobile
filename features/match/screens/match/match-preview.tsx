import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/theme';
import { MatchHero, type MatchHeroData } from '../../components/match-hero';
import { MatchTopBar } from '../../components/match-top-bar';
import { MatchSkeleton } from './match-skeleton';

const noop = () => undefined;

// O que aparece dentro da casca durante a transformação: igual ao primeiro quadro da tela da partida.
export function MatchPreview({ match }: { match: MatchHeroData }) {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.preview, { paddingTop: insets.top }]}>
            <MatchTopBar onBack={noop} onShare={noop} />
            <MatchHero match={match} />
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
