import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { Pressable, Text } from '@/components/ui';
import { colors, radius, sizes, spacing } from '@/theme';

export type MatchTab = 'events' | 'rosters';

const TABS: { value: MatchTab; label: string }[] = [
    { value: 'events', label: 'Lances' },
    { value: 'rosters', label: 'Elencos' },
];
const TRACK_PADDING = 3;

type MatchTabsProps = {
    value: MatchTab;
    onChange: (tab: MatchTab) => void;
    style?: StyleProp<ViewStyle>;
};

export function MatchTabs({ value, onChange, style }: MatchTabsProps) {
    return (
        <View style={[styles.track, style]} accessibilityRole="tablist">
            {TABS.map((tab) => {
                const selected = tab.value === value;
                return (
                    <Pressable
                        key={tab.value}
                        onPress={() => onChange(tab.value)}
                        haptic="select"
                        scale={false}
                        accessibilityRole="tab"
                        accessibilityState={{ selected }}
                        style={[styles.tab, selected && styles.selected]}
                    >
                        <Text variant={selected ? 'subtitleStrong' : 'subtitle'} color={selected ? 'text' : 'textMuted'}>
                            {tab.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    track: {
        flexDirection: 'row',
        height: sizes.segmented,
        marginTop: spacing.s20,
        marginHorizontal: spacing.screen,
        padding: TRACK_PADDING,
        borderRadius: radius.r18,
        backgroundColor: colors.surface,
    },
    tab: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.r18 - TRACK_PADDING,
    },
    selected: {
        backgroundColor: colors.raisedAlt,
    },
});
