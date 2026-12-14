import { Tabs } from 'expo-router/tabs';
import { AppTabBar, MONITOR_TABS, STUDENT_TABS, useTabs } from '@/features/shell';
import { SeasonGate } from '@/features/season';

export default function TabsLayout() {
    const visible = new Set(useTabs().map((tab) => tab.key));
    const tabs = [...STUDENT_TABS, ...MONITOR_TABS];

    return (
        <SeasonGate>
            <Tabs
                tabBar={(props) => <AppTabBar {...props} />}
                screenOptions={{ headerShown: false, animation: 'fade', sceneStyle: { backgroundColor: 'transparent' } }}
            >
                <Tabs.Screen name="index" options={{ href: null }} />
                {tabs.map((tab) => (
                    <Tabs.Screen key={tab.key} name={tab.key} options={{ href: visible.has(tab.key) ? undefined : null }} />
                ))}
            </Tabs>
        </SeasonGate>
    );
}
