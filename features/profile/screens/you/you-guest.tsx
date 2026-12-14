import { StyleSheet, View } from 'react-native';
import { Button, Text } from '@/components/ui';
import { spacing } from '@/theme';
import { YouGuestPerk } from './you-guest-perk';

export function YouGuest({ onLogin }: { onLogin: () => void }) {
    return (
        <View>
            <Text variant="bodyRegular" color="textMuted" style={styles.intro}>
                Você já vê todos os jogos sem conta. Entrando com o SUAP, você também pode:
            </Text>
            <View style={styles.perks}>
                <YouGuestPerk icon="groups" label="Montar e inscrever sua equipe" />
                <YouGuestPerk icon="notifications" label="Receber avisos de início, gols e fim" />
                <YouGuestPerk icon="link" label="Entrar numa equipe por convite" />
            </View>
            <Button label="Entrar com SUAP" onPress={onLogin} style={styles.login} />
        </View>
    );
}

const styles = StyleSheet.create({
    intro: {
        paddingTop: spacing.s16,
        paddingHorizontal: spacing.screen,
    },
    perks: {
        marginTop: spacing.s20,
        marginHorizontal: spacing.screen,
        gap: spacing.s18,
    },
    login: {
        marginTop: spacing.s28,
        marginHorizontal: spacing.screen,
    },
});
