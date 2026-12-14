import { Stack } from 'expo-router/stack';
import { ManagementGuard } from '@/features/management';
import { colors } from '@/theme';

// O guard fica na pilha da aba: qualquer rota aninhada (ex.: /today/match/[id]) já nasce protegida.
export default function Layout() {
    return (
        <ManagementGuard>
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
        </ManagementGuard>
    );
}
