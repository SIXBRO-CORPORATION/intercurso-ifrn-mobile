import { Stack } from 'expo-router/stack';
import { useAuth } from '@/hooks/useAuth';
import { colors } from '@/theme';

export function RootNavigator() {
    const { isInitializing } = useAuth();

    if (isInitializing) {
        return null;
    }

    return (
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="match/[id]" options={{ animation: 'none' }} />
        </Stack>
    );
}
