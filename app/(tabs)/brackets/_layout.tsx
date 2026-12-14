import { Stack } from 'expo-router/stack';
import { ManagementGuard } from '@/features/management';
import { colors } from '@/theme';

export default function Layout() {
    return (
        <ManagementGuard>
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
        </ManagementGuard>
    );
}
