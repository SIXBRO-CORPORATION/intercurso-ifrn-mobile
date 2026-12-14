import * as Haptics from 'expo-haptics';

const safe = (run: () => Promise<void>) => () => {
    run().catch(() => undefined);
};

export const haptics = {
    press: safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
    select: safe(() => Haptics.selectionAsync()),
    success: safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
    warning: safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)),
    holdComplete: safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)),
};
