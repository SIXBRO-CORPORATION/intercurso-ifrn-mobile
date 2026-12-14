import { Image, StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, spacing } from '@/theme';
import { LOGO_ASPECT, LOGO_SOURCE } from '../../constants';

const LOGO_HEIGHT = 72;

// Sem abas: não há nada para navegar até a próxima temporada abrir.
export function NoSeasonScreen() {
    return (
        <View style={styles.screen}>
            <Image source={LOGO_SOURCE} style={styles.logo} accessibilityIgnoresInvertColors />
            <Text variant="stateTitle" align="center" style={styles.title}>
                Nenhum Intercurso rolando agora
            </Text>
            <Text color="textMuted" align="center">
                A próxima temporada aparece aqui assim que for aberta.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.s12,
        paddingHorizontal: spacing.s44,
        backgroundColor: colors.bg,
    },
    logo: {
        height: LOGO_HEIGHT,
        width: LOGO_HEIGHT * LOGO_ASPECT,
        opacity: 0.9,
    },
    title: {
        marginTop: spacing.s16,
    },
});
