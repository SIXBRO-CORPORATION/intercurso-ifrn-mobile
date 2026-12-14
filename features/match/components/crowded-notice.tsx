import { StyleSheet, View } from 'react-native';
import { Pressable, Text } from '@/components/ui';
import { colors, radius, sizes, spacing } from '@/theme';

const BUTTON_PADDING = 14;

// Rede cheia (ticket recusado): em vez de erro, o placar segue por consulta e o login dá lances na hora,
// porque o limite de quem entra é por pessoa, não pelo IP do Wi-Fi do campus.
export function CrowdedNotice({ onLogin }: { onLogin: () => void }) {
    return (
        <View style={styles.notice}>
            <Text variant="calloutStrong">Muita gente assistindo nesta rede</Text>
            <Text variant="footnote" color="textMuted">
                Entre com o SUAP para lances na hora.
            </Text>
            <Pressable onPress={onLogin} accessibilityRole="button" style={styles.button}>
                <Text variant="subtitleStrong" color="onLight">
                    Entrar com SUAP
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    notice: {
        marginTop: spacing.s16,
        marginHorizontal: spacing.screen,
        paddingVertical: spacing.s14,
        paddingHorizontal: spacing.s16,
        borderRadius: radius.r14,
        backgroundColor: colors.surface,
        gap: spacing.s4,
    },
    button: {
        marginTop: spacing.s8,
        alignSelf: 'flex-start',
        height: sizes.smallButton,
        justifyContent: 'center',
        paddingHorizontal: BUTTON_PADDING,
        borderRadius: radius.r18,
        backgroundColor: colors.text,
    },
});
