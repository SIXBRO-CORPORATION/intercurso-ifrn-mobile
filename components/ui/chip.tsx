import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { Icon, type IconName } from './icon/icon';
import { Pressable } from './pressable';
import { Text } from './text';

type ChipProps = {
    label: string;
    selected: boolean;
    onPress: () => void;
    icon?: IconName;
};

// Filtro: responde na hora (troca de cor sem esperar o dado); só o conteúdo abaixo vira skeleton.
export function Chip({ label, selected, onPress, icon }: ChipProps) {
    const fg = selected ? colors.onLight : colors.textSoft;

    return (
        <Pressable
            onPress={onPress}
            haptic="select"
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            style={[styles.chip, selected && styles.selected]}
        >
            {icon && <Icon name={icon} size={18} color={fg} filled={selected} />}
            <Text variant="subtitle" style={{ color: fg }}>
                {label}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s6,
        height: 36,
        paddingHorizontal: spacing.s14,
        borderRadius: radius.r18,
        backgroundColor: colors.field,
    },
    selected: {
        backgroundColor: colors.text,
    },
});
