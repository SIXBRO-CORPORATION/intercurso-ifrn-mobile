import { StyleSheet } from 'react-native';
import { Icon, Pressable, Text } from '@/components/ui';
import { colors, spacing } from '@/theme';

const ARROW = 18;
const PILL_HEIGHT = 40;
const HIT_SLOP = 2;

type PillButtonProps = {
    label: string;
    arrow?: boolean;
    onPress: () => void;
};

export function PillButton({ label, arrow = false, onPress }: PillButtonProps) {
    return (
        <Pressable onPress={onPress} haptic="press" accessibilityRole="button" hitSlop={HIT_SLOP} style={styles.pill}>
            <Text variant="callout">{label}</Text>
            {arrow ? <Icon name="arrow_forward" size={ARROW} /> : null}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    pill: {
        height: PILL_HEIGHT,
        borderRadius: PILL_HEIGHT / 2,
        paddingHorizontal: spacing.s18,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s4,
        backgroundColor: colors.field,
    },
});
