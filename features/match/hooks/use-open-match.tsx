import { useCallback, useRef } from 'react';
import { router } from 'expo-router';
import { useMorph } from '@/components/motion';
import { matchHref, type OpenMatch } from '../match-morph';
import { rememberMatchOrigin } from '../match-preview-store';
import { MatchPreview } from '../screens/match/match-preview';

// Linha → partida: a linha cresce até virar a tela (container transform) e a rota troca por baixo.
export function useOpenMatch(): OpenMatch {
    const { expand } = useMorph();
    // Toque duplo não abre duas partidas.
    const opening = useRef(false);

    return useCallback(
        (match, morphId) => {
            if (opening.current) return;
            opening.current = true;
            rememberMatchOrigin(match.match_id, { preview: match, morphId });
            expand(morphId, {
                onExpanded: () => router.push(matchHref(match.match_id) as never),
                renderPreview: () => <MatchPreview match={match} />,
            }).finally(() => {
                opening.current = false;
            });
        },
        [expand]
    );
}
