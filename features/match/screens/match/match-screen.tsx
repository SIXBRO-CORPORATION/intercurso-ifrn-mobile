import { router } from 'expo-router';
import { Share, StyleSheet, View } from 'react-native';
import { Button, EmptyState, Screen } from '@/components/ui';
import { useMatchDetails } from '@/hooks/useMatches';
import { useMatchLive } from '@/hooks/useRealtime';
import { sizes, spacing } from '@/theme';
import { friendlyErrorMessage, isNetworkError } from '@/utils/api-error-message';
import { MatchHero, type MatchHeroData } from '../../components/match-hero';
import { MatchTopBar } from '../../components/match-top-bar';
import { useCloseMatch } from '../../hooks/use-close-match';
import { matchPreview } from '../../match-preview-store';
import { matchShareText } from '../../match-share';
import { GoalsSection } from './goals-section';
import { MatchFacts } from './match-facts';
import { MatchSkeleton } from './match-skeleton';
import { RostersSection } from './rosters-section';

// 1.4 Partida: um jogo, quando, onde e quem. O topo vem da linha tocada; o resto espera o GET.
export function MatchScreen({ matchId }: { matchId: string }) {
    const { data: match, error, refetch } = useMatchDetails(matchId);
    useMatchLive(match?.status === 'IN_PROGRESS' ? matchId : undefined);
    const close = useCloseMatch(matchId);
    const offline = !!match && isNetworkError(error);
    const preview = matchPreview(matchId);
    // A resposta da partida não traz o grupo; ele continua vindo da linha.
    const hero: MatchHeroData | undefined = match ? { ...preview, ...match, group_name: preview?.group_name } : preview;

    const share = () => {
        if (hero) Share.share({ message: matchShareText(hero) }).catch(() => undefined);
    };
    // "Me avise" e "Compartilhar resultado" são dos Fluxos 3/8 e 9; até lá, levam para Você.
    const later = () => router.navigate('/you' as never);

    return (
        <Screen withTabBar={false} footer={match?.status === 'FINISHED' ? <ShareFooter onPress={share} /> : undefined}>
            <MatchTopBar onBack={close} onShare={share} />
            {hero ? <MatchHero match={hero} offline={offline} /> : null}
            {match ? (
                <>
                    {match.status !== 'FINISHED' && <MatchFacts match={match} />}
                    {match.status === 'SCHEDULED' && (
                        <Button
                            label="Me avise quando começar"
                            icon="notifications"
                            variant="secondary"
                            onPress={later}
                            style={styles.notify}
                        />
                    )}
                    {match.status === 'SCHEDULED' ? (
                        <RostersSection match={match} />
                    ) : match.modality_configuration?.score_type === 'GOALS' ? (
                        <GoalsSection match={match} />
                    ) : null}
                </>
            ) : error ? (
                <EmptyState
                    icon="wifi_off"
                    title="Não deu para carregar a partida"
                    message={friendlyErrorMessage(error, 'Tente de novo em instantes.')}
                    action={{ label: 'Tentar de novo', onPress: () => refetch() }}
                />
            ) : (
                <MatchSkeleton />
            )}
            {/* O botão fixo de compartilhar não pode cobrir o último lance. */}
            {match?.status === 'FINISHED' && <View style={styles.footerSpace} />}
        </Screen>
    );
}

function ShareFooter({ onPress }: { onPress: () => void }) {
    return (
        <View style={styles.footer}>
            <Button label="Compartilhar resultado" icon="ios_share" onPress={onPress} />
        </View>
    );
}

const FOOTER_BOTTOM = 40;

const styles = StyleSheet.create({
    notify: {
        marginTop: spacing.s12,
        marginHorizontal: spacing.screen,
    },
    footerSpace: {
        height: sizes.button + FOOTER_BOTTOM,
    },
    footer: {
        position: 'absolute',
        left: spacing.screen,
        right: spacing.screen,
        bottom: FOOTER_BOTTOM,
    },
});
