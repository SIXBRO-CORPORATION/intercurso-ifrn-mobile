import { router } from 'expo-router';
import { Share, StyleSheet, View } from 'react-native';
import { Button, EmptyState, Screen } from '@/components/ui';
import { spacing } from '@/theme';
import { friendlyErrorMessage, isNetworkError } from '@/utils/api-error-message';
import { LiveFailedBanner } from '../../components/live-failed-banner';
import { LiveToast } from '../../components/live-toast';
import { MatchHero, type MatchHeroData } from '../../components/match-hero';
import { MatchTopBar } from '../../components/match-top-bar';
import { SHARE_FOOTER_SPACE, ShareFooter } from '../../components/share-footer';
import { useCloseMatch } from '../../hooks/use-close-match';
import { useLiveMatch } from '../../hooks/use-live-match';
import { useReportMatchLanded } from '../../hooks/use-report-match-landed';
import { matchPreview } from '../../match-preview-store';
import { matchShareText } from '../../match-share';
import { GoalsSection } from './goals-section';
import { LiveBody } from './live-body';
import { LiveTop } from './live-top';
import { MatchFacts } from './match-facts';
import { MatchSkeleton } from './match-skeleton';
import { RostersSection } from './rosters-section';

export function MatchScreen({ matchId }: { matchId: string }) {
    const { match, error, refetch, state, reconnectedAt, retry, bump, flashId, toast, annulled, watchedLive } =
        useLiveMatch(matchId);
    const close = useCloseMatch(matchId);
    useReportMatchLanded();
    const offline = !!match && isNetworkError(error);
    const preview = matchPreview(matchId);
    const hero: MatchHeroData | undefined = match ? { ...preview, ...match, group_name: preview?.group_name } : preview;
    const live = hero?.status === 'IN_PROGRESS';
    const finished = match?.status === 'FINISHED';
    const channel = live && state === 'closed' ? 'connecting' : state;

    const share = () => {
        if (hero) Share.share({ message: matchShareText(hero) }).catch(() => undefined);
    };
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
            {hero && (live || (watchedLive && finished)) ? (
                <LiveTop hero={hero} match={match} state={channel} bump={bump} reconnectedAt={reconnectedAt} />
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
                        <LiveBody
                            match={match}
                            state={channel}
                            live={live}
                            annulled={annulled}
                            flashId={flashId}
                            onLogin={later}
                        />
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
