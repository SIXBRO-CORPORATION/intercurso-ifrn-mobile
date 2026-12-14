import { Redirect } from 'expo-router';
import { useTabs } from '@/features/shell';

export default function Route() {
    const [first] = useTabs();
    return <Redirect href={`/${first.key}` as never} />;
}
