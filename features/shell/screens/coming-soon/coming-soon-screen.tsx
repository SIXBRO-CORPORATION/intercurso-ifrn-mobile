import { EmptyState, Header, Screen } from '@/components/ui';

type ComingSoonScreenProps = {
    title: string;
};

// Placeholder das rotas que ainda não foram refeitas no Design v2.
export function ComingSoonScreen({ title }: ComingSoonScreenProps) {
    return (
        <Screen>
            <Header title={title} />
            <EmptyState
                icon="hourglass_top"
                title="Em construção"
                message="Esta parte do app está sendo redesenhada e chega nas próximas versões."
            />
        </Screen>
    );
}
