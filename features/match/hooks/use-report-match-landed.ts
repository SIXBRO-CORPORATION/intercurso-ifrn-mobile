import { useEffect } from 'react';
import { useNavigation, type NativeStackNavigationProp } from 'expo-router';
import type { ParamListBase } from 'expo-router/react-navigation';
import { useMorph } from '@/components/motion';

/**
 * Lets the open-match morph leave only once the native screen is really on screen. JS frames are not enough:
 * Android attaches the pushed screen on its own schedule, and removing the overlay early flashes the origin.
 */
export function useReportMatchLanded() {
    const navigation = useNavigation<NativeStackNavigationProp<ParamListBase>>();
    const { landed } = useMorph();

    useEffect(
        () =>
            navigation.addListener('transitionEnd', (event) => {
                if (!event.data.closing) requestAnimationFrame(landed);
            }),
        [navigation, landed]
    );
}
