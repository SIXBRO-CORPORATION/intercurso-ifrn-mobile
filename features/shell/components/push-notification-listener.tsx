import { useEffect } from 'react';
import { router } from 'expo-router';
import { useToast } from '@/providers/ToastProvider';
import { pushNotificationService, type RemoteMessage } from '@/services/notification.service';

function navigateFromPushMessage(message: RemoteMessage) {
    const matchId = message.data?.match_id;
    if (typeof matchId === 'string' && matchId.length > 0) {
        router.push(`/match/${matchId}` as never);
    }
}

export function PushNotificationListener() {
    const { info } = useToast();

    useEffect(() => {
        (async () => {
            if (!(await pushNotificationService.isEnabled())) {
                await pushNotificationService.flushPendingCleanup().catch((error) => {
                    console.warn('[push-notification] Falha ao concluir a limpeza pendente:', error);
                });
                return;
            }

            const granted = await pushNotificationService.requestPermission();
            if (!granted) return;

            await pushNotificationService.subscribeToPublicTopics().catch((error) => {
                console.warn('[push-notification] Falha ao inscrever nos tópicos públicos:', error);
            });
        })();

        const unsubscribeForeground = pushNotificationService.onForegroundMessage(async (message) => {
            if (!(await pushNotificationService.isEnabled())) return;

            const text = [message.notification?.title, message.notification?.body]
                .filter(Boolean)
                .join(' — ');
            if (text) info(text);
        });

        const unsubscribeOpenedApp = pushNotificationService.onNotificationOpenedApp(
            navigateFromPushMessage
        );

        pushNotificationService.getInitialNotification().then((message) => {
            if (message) navigateFromPushMessage(message);
        });

        const unsubscribeTokenRefresh = pushNotificationService.onTokenRefresh(async (token) => {
            if (!(await pushNotificationService.isEnabled())) return;

            pushNotificationService.registerDeviceToken(token).catch((error) => {
                console.warn('[push-notification] Falha ao atualizar o device token:', error);
            });
        });

        return () => {
            unsubscribeForeground();
            unsubscribeOpenedApp();
            unsubscribeTokenRefresh();
        };
    }, [info]);

    return null;
}
