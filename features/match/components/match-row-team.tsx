import { Text } from '@/components/ui';

type MatchRowTeamProps = {
    name: string | null;
    dimmed: boolean;
};

export function MatchRowTeam({ name, dimmed }: MatchRowTeamProps) {
    if (name === null) {
        return (
            <Text variant="bodyMedium" color="textFaint" numberOfLines={1}>
                A definir
            </Text>
        );
    }
    return (
        <Text variant={dimmed ? 'bodyMedium' : 'body'} color={dimmed ? 'textMuted' : 'text'} numberOfLines={1}>
            {name}
        </Text>
    );
}
