import { useNavigationContainerRef } from 'expo-router';
import { ThemeProvider } from 'expo-router/react-navigation';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useReactNavigationDevTools } from '@dev-plugins/react-navigation';
import { useReactQueryDevTools } from '@dev-plugins/react-query';
import { MorphProvider } from '@/components/motion';
import { LoginRequestProvider } from '@/features/auth';
import { AuthProvider } from '@/hooks/useAuth';
import { QueryProvider } from '@/providers/QueryProvider';
import { ToastProvider } from '@/providers/ToastProvider';
import { queryClient } from '@/QueryClient';
import { colors, navigationTheme } from '@/theme';
import { PushNotificationListener } from './push-notification-listener';
import { RootNavigator } from './root-navigator';
import { SplashGate } from './splash-gate';
import { SplashOverlay } from './splash-overlay';

export function RootShell() {
    const navigationRef = useNavigationContainerRef();
    useReactNavigationDevTools(navigationRef as unknown as Parameters<typeof useReactNavigationDevTools>[0]);
    useReactQueryDevTools(queryClient);

    return (
        <GestureHandlerRootView style={styles.root}>
            <SafeAreaProvider>
                <ThemeProvider value={navigationTheme}>
                    <QueryProvider>
                        <ToastProvider>
                            <AuthProvider>
                                <MorphProvider>
                                    <LoginRequestProvider>
                                        <StatusBar style="light" />
                                        <SplashGate />
                                        <PushNotificationListener />
                                        <RootNavigator />
                                        <SplashOverlay />
                                    </LoginRequestProvider>
                                </MorphProvider>
                            </AuthProvider>
                        </ToastProvider>
                    </QueryProvider>
                </ThemeProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    root: {
        flex: 1,
        backgroundColor: colors.bg,
    },
});
