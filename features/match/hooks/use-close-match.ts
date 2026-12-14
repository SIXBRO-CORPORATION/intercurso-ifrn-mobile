import { useCallback, useRef } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { BackHandler } from 'react-native';
import { useMorph } from '@/components/motion';
import { matchOriginMorphId } from '../match-preview-store';

// Voltar faz o caminho inverso: a tela encolhe até a linha que foi tocada; se ela saiu da lista, só some.
export function useCloseMatch(matchId: string) {
    const { collapse } = useMorph();
    const closing = useRef(false);

    const close = useCallback(() => {
        if (closing.current) return;
        closing.current = true;
        const leave = () => (router.canGoBack() ? router.back() : router.replace('/' as never));
        const morphId = matchOriginMorphId(matchId);
        if (!morphId) {
            leave();
            return;
        }
        collapse(morphId, leave);
    }, [collapse, matchId]);

    useFocusEffect(
        useCallback(() => {
            const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
                close();
                return true;
            });
            return () => subscription.remove();
        }, [close])
    );

    return close;
}
