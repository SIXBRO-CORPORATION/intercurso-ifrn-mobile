import { useCallback } from 'react';
import { router, useFocusEffect } from 'expo-router';
import { BackHandler } from 'react-native';
import { useMorph } from '@/components/motion';
import { matchMorphId } from '../match-morph';

// Voltar faz o caminho inverso da transformação: a tela encolhe até a mesma linha (ou some, se ela saiu da lista).
export function useCloseMatch(matchId: string) {
    const { collapse } = useMorph();

    const close = useCallback(() => {
        collapse(matchMorphId(matchId), () => (router.canGoBack() ? router.back() : router.replace('/' as never)));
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
