import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, sizes } from '@/theme';
import { teamInitials } from '@/utils/team-initials';

type TeamMarkProps = {
    // null = adversário ainda não definido: lugar tracejado, nunca erro.
    name: string | null;
    // small 26 (card ao vivo), medium 36 (campeões), live 56 (topo ao vivo), large 64 (topo da partida).
    size?: 'small' | 'medium' | 'live' | 'large';
    dimmed?: boolean;
};

export function TeamMark({ name, size = 'small', dimmed = false }: TeamMarkProps) {
    const dimension = DIMENSION[size];
    const box = { width: dimension, height: dimension, borderRadius: dimension / 2 };

    if (name === null) {
        return (
            <View style={[styles.mark, styles.unknown, box]}>
                <Text variant={size === 'large' ? 'markUnknown' : 'markSmall'} color="textFaint">
                    ?
                </Text>
            </View>
        );
    }

    return (
        <View style={[styles.mark, styles.known, box]}>
            <Text variant={LABEL[size]} color={dimmed ? 'textFaint' : 'textSoft'}>
                {teamInitials(name)}
            </Text>
        </View>
    );
}

const UNKNOWN_BORDER = 1.5;
const DIMENSION = { small: sizes.teamMark, medium: sizes.teamMarkMedium, live: sizes.teamMarkLive, large: sizes.teamMarkLarge } as const;
const LABEL = { small: 'markSmall', medium: 'markMedium', live: 'markLive', large: 'markLarge' } as const;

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
