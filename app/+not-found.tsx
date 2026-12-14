import { router } from 'expo-router';
import { EmptyState, Screen } from '@/components/ui';

export default function NotFoundRoute() {
    return (
        <Screen withTabBar={false}>
            <EmptyState
                icon="link_off"
                title="Esse link não leva a lugar nenhum"
                message="Pode ter expirado ou mudado de lugar."
                action={{ label: 'Ir para o início', onPress: () => router.replace('/' as never), variant: 'primary' }}
            />
        </Screen>
    );
}
