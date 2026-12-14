import { router } from 'expo-router';
import { useState } from 'react';
import { Share, StyleSheet, View } from 'react-native';
import { Button, EmptyState, Screen } from '@/components/ui';
import { spacing } from '@/theme';
import { friendlyErrorMessage, isNetworkError } from '@/utils/api-error-message';
import { CrowdedNotice } from '../../components/crowded-notice';
import { LiveFailedBanner } from '../../components/live-failed-banner';
import { LiveHero } from '../../components/live-hero';
import { LiveToast } from '../../components/live-toast';
import { MatchHero, type MatchHeroData } from '../../components/match-hero';
import { MatchTabs, type MatchTab } from '../../components/match-tabs';
import { MatchTopBar } from '../../components/match-top-bar';
import { SHARE_FOOTER_SPACE, ShareFooter } from '../../components/share-footer';
import { useCloseMatch } from '../../hooks/use-close-match';
import { useLiveMatch } from '../../hooks/use-live-match';
import { livePause } from '../../live-timeline';
import { matchPreview } from '../../match-preview-store';
import { matchShareText } from '../../match-share';
import { GoalsSection } from './goals-section';
import { LiveEventsSection } from './live-events-section';
import { LiveRostersSection } from './live-rosters-section';
import { MatchFacts } from './match-facts';
import { MatchSkeleton } from './match-skeleton';
import { RostersSection } from './rosters-section';

// 1.4 Partida e 2 Ao vivo: um jogo, quando, onde e quem. O topo vem da linha tocada; o resto espera o GET.
export function MatchScreen({ matchId }: { matchId: string }) {
    const { match, error, refetch, state, reconnectedAt, retry, bump, flashId, toast, annulled, watchedLive } =
        useLiveMatch(matchId);
    const [tab, setTab] = useState<MatchTab>('events');
    const close = useCloseMatch(matchId);
    const offline = !!match && isNetworkError(error);
    const preview = matchPreview(matchId);
    // A resposta da partida não traz o grupo; ele continua vindo da linha.
    const hero: MatchHeroData | undefined = match ? { ...preview, ...match, group_name: preview?.group_name } : preview;
    const live = hero?.status === 'IN_PROGRESS';
    const finished = match?.status === 'FINISHED';
    // Antes do GET o canal nem começou; para quem olha, já está conectando.
    const channel = live && state === 'closed' ? 'connecting' : state;

    const share = () => {
        if (hero) Share.share({ message: matchShareText(hero) }).catch(() => undefined);
    };
    // "Me avise", o sino e o SUAP são dos Fluxos 3 e 8; até lá, levam para Você.
    const later = () => router.navigate('/you' as never);

    return (
        <Screen
            withTabBar={false}
            footer={
                <>
                    {finished && <ShareFooter onPress={share} />}
                    <LiveToast data={toast} />
                </>
            }
        >
            <MatchTopBar onBack={close} onShare={share} onNotify={live ? later : undefined} />
            {live && channel === 'failed' && <LiveFailedBanner onRetry={retry} />}
            {hero && live ? (
                <LiveHero
                    match={hero}
                    state={channel}
                    pause={livePause(hero.clock_running, match?.timeline ?? [])}
                    bump={bump}
                    reconnectedAt={reconnectedAt}
                />
            ) : hero ? (
                <MatchHero match={hero} offline={offline} />
            ) : null}
            {match ? (
                <>
                    {match.status === 'SCHEDULED' && <MatchFacts match={match} />}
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
                    ) : live || watchedLive ? (
                        <>
                            <MatchTabs value={tab} onChange={setTab} />
                            {live && channel === 'crowded' && <CrowdedNotice onLogin={later} />}
                            {tab === 'rosters' ? (
                                <LiveRostersSection match={match} annulled={annulled} />
                            ) : (
                                <LiveEventsSection match={match} annulled={annulled} flashId={flashId} />
                            )}
                        </>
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
            {finished && <View style={styles.footerSpace} />}
        </Screen>
    );
}

const styles = StyleSheet.create({
    notify: {
        marginTop: spacing.s12,
        marginHorizontal: spacing.screen,
    },
    footerSpace: {
        height: SHARE_FOOTER_SPACE,
    },
});
