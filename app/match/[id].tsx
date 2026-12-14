import { useLocalSearchParams } from 'expo-router';
import { MatchScreen } from '@/features/match';

export default function Route() {
    const { id } = useLocalSearchParams<{ id: string }>();
    return <MatchScreen matchId={id} />;
}
