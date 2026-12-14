import * as Haptics from 'expo-haptics';

// Háptico nunca pode quebrar a ação: falha silenciosa em aparelho sem motor.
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
