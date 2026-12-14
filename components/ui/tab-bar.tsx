import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, sizes, spacing, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Pressable } from './pressable';
import { Text } from './text';

export type TabBarItem = {
    key: string;
    label: string;
    icon: IconName;
    badge?: boolean;
};

type TabBarProps = {
    items: TabBarItem[];
    activeKey: string;
    onSelect: (key: string) => void;
    // Cor da aba ativa: branco por padrão; o modo monitor usa amarelo (DS).
    activeColor?: ColorToken;
};

// Conteúdo da barra no protótipo: 84 de altura menos a área do indicador de gestos.
export const TAB_BAR_CONTENT_HEIGHT = 54;

export function TabBar({ items, activeKey, onSelect, activeColor = 'text' }: TabBarProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, spacing.s8) }]} accessibilityRole="tablist">
            {items.map((item) => {
                const active = item.key === activeKey;
                const color = active ? colors[activeColor] : colors.textFaint;
                return (
                    <Pressable
                        key={item.key}
                        onPress={() => onSelect(item.key)}
                        haptic={active ? 'none' : 'select'}
                        accessibilityRole="tab"
                        accessibilityLabel={item.label}
                        accessibilityState={{ selected: active }}
                        style={styles.item}
                    >
                        <View>
                            <Icon name={item.icon} size={sizes.tabIcon} color={color} filled={active} />
                            {item.badge && <View style={styles.badge} />}
                        </View>
                        <Text variant="tab" style={{ color }} numberOfLines={1}>
                            {item.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    bar: {
        flexDirection: 'row',
        paddingTop: 7,
        backgroundColor: colors.tabBar,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.border,
    },
    item: {
        flex: 1,
        height: TAB_BAR_CONTENT_HEIGHT - 7,
        alignItems: 'center',
        gap: spacing.s2,
    },
    badge: {
        position: 'absolute',
        top: 0,
        right: -2,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.monitor,
    },
});
