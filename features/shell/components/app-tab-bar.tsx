import type { BottomTabBarProps } from 'expo-router/tabs';
import { TabBar, type TabBarItem } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { isMonitorOrAbove } from '@/utils/permissions';

// Aluno/visitante: Início · Jogos · Tabela · Você. Monitor: Hoje · Inscrições · Chaves · Temporada.
export const STUDENT_TABS: TabBarItem[] = [
    { key: 'home', label: 'Início', icon: 'home' },
    { key: 'games', label: 'Jogos', icon: 'calendar_month' },
    { key: 'table', label: 'Tabela', icon: 'leaderboard' },
    { key: 'you', label: 'Você', icon: 'person' },
];

export const MONITOR_TABS: TabBarItem[] = [
    { key: 'today', label: 'Hoje', icon: 'sports_score' },
    { key: 'registrations', label: 'Inscrições', icon: 'fact_check' },
    { key: 'brackets', label: 'Chaves', icon: 'account_tree' },
    { key: 'season', label: 'Temporada', icon: 'event_note' },
];

function useIsMonitor() {
    const { user } = useAuth();
    return isMonitorOrAbove(user);
}

export function useTabs() {
    return useIsMonitor() ? MONITOR_TABS : STUDENT_TABS;
}

export function AppTabBar({ state, navigation }: BottomTabBarProps) {
    const items = useTabs();
    const isMonitor = useIsMonitor();
    const activeKey = state.routes[state.index]?.name ?? '';

    const handleSelect = (key: string) => {
        const route = state.routes.find((candidate) => candidate.name === key);
        if (!route) return;
        const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
        if (activeKey !== key && !event.defaultPrevented) navigation.navigate(key);
    };

    return <TabBar items={items} activeKey={activeKey} onSelect={handleSelect} activeColor={isMonitor ? 'monitor' : 'text'} />;
}
