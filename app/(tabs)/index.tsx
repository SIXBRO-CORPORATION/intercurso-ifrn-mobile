import { Redirect } from 'expo-router';
import { useTabs } from '@/features/shell';

// A raiz abre na primeira aba do papel de quem está usando (Início ou Hoje).
export default function Route() {
    const [first] = useTabs();
    return <Redirect href={`/${first.key}` as never} />;
}
