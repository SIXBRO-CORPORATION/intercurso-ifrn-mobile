import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '@/theme';

const DOT = 8;
const RING = 1.5;

// Sets vencidos embaixo do nome do time: cheio = vencido, contorno = ainda falta.
export function SetDots({ won, total }: { won: number; total: number }) {
    return (
        <View style={styles.row} accessibilityLabel={`${won} de ${total} sets`}>
            {Array.from({ length: total }, (_, index) => (
                <View key={index} style={[styles.dot, index < won ? styles.won : styles.open]} />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        gap: spacing.s4,
    },
    dot: {
        width: DOT,
        height: DOT,
        borderRadius: DOT / 2,
    },
    won: {
        backgroundColor: colors.text,
    },
    open: {
        borderWidth: RING,
        borderColor: colors.textDisabled,
    },
});
