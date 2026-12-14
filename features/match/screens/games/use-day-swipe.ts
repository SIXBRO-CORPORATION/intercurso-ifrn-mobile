import { useMemo } from 'react';
import { Gesture } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';

// Só vira arrasto de dia depois de 20 dp na horizontal; qualquer movimento vertical antes disso é rolagem.
const ACTIVATE_X = 20;
const FAIL_Y = 12;
const SWIPE_DISTANCE = 60;

export function useDaySwipe(onSwipe: (delta: 1 | -1) => void) {
    return useMemo(
        () =>
            Gesture.Pan()
                .activeOffsetX([-ACTIVATE_X, ACTIVATE_X])
                .failOffsetY([-FAIL_Y, FAIL_Y])
                .onEnd((event) => {
                    if (Math.abs(event.translationX) < SWIPE_DISTANCE) return;
                    runOnJS(onSwipe)(event.translationX < 0 ? 1 : -1);
                }),
        [onSwipe]
    );
}
