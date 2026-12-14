import { useLocalSearchParams } from 'expo-router';
import { GamesScreen } from '@/features/match';

export default function Route() {
    const { day } = useLocalSearchParams<{ day?: string }>();
    return <GamesScreen initialDay={day} />;
}
