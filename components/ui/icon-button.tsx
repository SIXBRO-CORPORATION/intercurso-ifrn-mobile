import { StyleSheet } from 'react-native';
import { colors, sizes, type ColorToken } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Pressable } from './pressable';

type IconButtonProps = {
    icon: IconName;
    onPress: () => void;
    accessibilityLabel: string;
    tone?: 'plain' | 'raised';
    color?: ColorToken;
    size?: number;
};

// Alvo de toque sempre ≥ 44 dp, mesmo quando o círculo visível é menor.
const HIT_SLOP = (sizes.hit - sizes.iconButton) / 2;

export function IconButton({ icon, onPress, accessibilityLabel, tone = 'plain', color = 'text', size = sizes.icon }: IconButtonProps) {
    return (
        <Pressable
            onPress={onPress}
            haptic="press"
            hitSlop={HIT_SLOP}
            accessibilityLabel={accessibilityLabel}
            style={[styles.base, tone === 'raised' && styles.raised]}
        >
            <Icon name={icon} size={size} color={colors[color]} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    base: {
        width: sizes.iconButton,
        height: sizes.iconButton,
        borderRadius: sizes.iconButton / 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    raised: {
        backgroundColor: colors.raised,
    },
});
