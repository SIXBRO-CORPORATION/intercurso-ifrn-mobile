import type { ReactNode } from 'react';
import { router } from 'expo-router';
import { EmptyState, Screen } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { isMonitorOrAbove } from '@/utils/permissions';

// Experiência, não segurança: o backend reautoriza tudo. Evita que um deep link mostre a gestão a quem não é monitor.
export function ManagementGuard({ children }: { children: ReactNode }) {
    const { user } = useAuth();

    if (isMonitorOrAbove(user)) return <>{children}</>;

    return (
        <Screen withTabBar={false}>
            <EmptyState
                icon="lock"
                title="Área dos monitores"
                message="Esta parte é para quem organiza o Intercurso."
                action={{ label: 'Voltar ao início', onPress: () => router.replace('/home' as never), variant: 'primary' }}
            />
        </Screen>
    );
}
