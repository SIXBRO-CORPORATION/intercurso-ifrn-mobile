import { router, useNavigationContainerRef } from 'expo-router';
import { Stack } from 'expo-router/stack';
import { ThemeProvider } from 'expo-router/react-navigation';
import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { MorphProvider } from '@/components/motion';
import { QueryProvider } from '@/providers/QueryProvider';
import * as SplashScreen from 'expo-splash-screen';
import { useReactNavigationDevTools } from '@dev-plugins/react-navigation';
import { useReactQueryDevTools } from '@dev-plugins/react-query';
import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { ToastProvider, useToast } from '@/providers/ToastProvider';
import { pushNotificationService, type RemoteMessage } from '@/services/notification.service';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { queryClient } from '@/QueryClient';
import { colors, fonts, navigationTheme } from '@/theme';
import { SplashOverlay } from '@/features/shell';

export {
    ErrorBoundary,
} from 'expo-router';

SplashScreen.preventAutoHideAsync();

function RootLayout() {
    const [loaded, error] = useFonts(fonts);

    useEffect(() => {
        if (error) throw error;
    }, [error]);

    if (!loaded) {
        return null;
    }

    return <RootLayoutNav />;
}

function SplashGate() {
    const { isInitializing } = useAuth();

    useEffect(() => {
        if (!isInitializing) {
            SplashScreen.hideAsync();
        }
    }, [isInitializing]);

    return null;
}

function navigateFromPushMessage(message: RemoteMessage) {
    const matchId = message.data?.match_id;
    if (typeof matchId === 'string' && matchId.length > 0) {
        router.push(`/match/${matchId}` as never);
    }
}

function PushNotificationListener() {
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

function RootNavigator() {
    const { isInitializing } = useAuth();

    if (isInitializing) {
        return null;
    }

    // Leitura é pública (ADR 0004): todo mundo entra direto nas abas; o login nasce de uma ação.
    return (
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
            <Stack.Screen name="(tabs)" />
            {/* Sem animação do router: quem anima é a linha que cresce até virar a partida (Morph). */}
            <Stack.Screen name="match/[id]" options={{ animation: 'none' }} />
        </Stack>
    );
}

function RootLayoutNav() {
    const navigationRef = useNavigationContainerRef();
    // O plugin de devtools tipa o ref com a cópia própria do react-navigation; em runtime é o mesmo objeto.
    useReactNavigationDevTools(navigationRef as unknown as Parameters<typeof useReactNavigationDevTools>[0]);
    useReactQueryDevTools(queryClient);

    return (
        <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.bg }}>
            <SafeAreaProvider>
                <ThemeProvider value={navigationTheme}>
                    <QueryProvider>
                        <ToastProvider>
                            <AuthProvider>
                                <MorphProvider>
                                    <StatusBar style="light" />
                                    <SplashGate />
                                    <PushNotificationListener />
                                    <RootNavigator />
                                    <SplashOverlay />
                                </MorphProvider>
                            </AuthProvider>
                        </ToastProvider>
                    </QueryProvider>
                </ThemeProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}

export default RootLayout;