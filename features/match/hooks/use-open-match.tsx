import { useCallback } from 'react';
import { router } from 'expo-router';
import { useMorph } from '@/components/motion';
import type { MatchListItemResponse } from '@/types/match-list';
import { matchHref, matchMorphId } from '../match-morph';
import { rememberMatchPreview } from '../match-preview-store';
import { MatchPreview } from '../screens/match/match-preview';

// Linha → partida: a linha cresce até virar a tela (container transform) e a rota troca por baixo.
export function useOpenMatch() {
    const { expand } = useMorph();

    return useCallback(
        (match: MatchListItemResponse) => {
            rememberMatchPreview(match.match_id, match);
            expand(matchMorphId(match.match_id), {
                onExpanded: () => router.push(matchHref(match.match_id) as never),
                renderPreview: () => <MatchPreview match={match} />,
            });
        },
        [expand]
    );
}
