import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, sizes } from '@/theme';
import { teamInitials } from '@/utils/team-initials';

type TeamMarkProps = {
    // null = adversário ainda não definido: lugar tracejado, nunca erro.
    name: string | null;
    size?: 'small' | 'large';
    dimmed?: boolean;
};

export function TeamMark({ name, size = 'small', dimmed = false }: TeamMarkProps) {
    const dimension = size === 'small' ? sizes.teamMark : sizes.teamMarkLarge;
    const box = { width: dimension, height: dimension, borderRadius: dimension / 2 };

    if (name === null) {
        return (
            <View style={[styles.mark, styles.unknown, box]}>
                <Text variant={size === 'small' ? 'markSmall' : 'markUnknown'} color="textFaint">
                    ?
                </Text>
            </View>
        );
    }

    return (
        <View style={[styles.mark, styles.known, box]}>
            <Text variant={size === 'small' ? 'markSmall' : 'markLarge'} color={dimmed ? 'textFaint' : 'textSoft'}>
                {teamInitials(name)}
            </Text>
        </View>
    );
}

const UNKNOWN_BORDER = 1.5;

const styles = StyleSheet.create({
    mark: {
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    known: {
        backgroundColor: colors.raised,
    },
    unknown: {
        borderWidth: UNKNOWN_BORDER,
        borderStyle: 'dashed',
        borderColor: colors.textDisabled,
    },
});
