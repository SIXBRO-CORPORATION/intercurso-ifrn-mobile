import { StyleSheet, View } from 'react-native';
import { Button, Text } from '@/components/ui';
import { colors, radius, sizes, spacing } from '@/theme';
import { campusDayKey, formatShortDay } from '@/utils/campus-calendar';

type YouInviteCardProps = {
    registrationEnd: string;
    onModalities: () => void;
    onCreateTeam: () => void;
};

function deadline(isoDate: string): string {
    const day = formatShortDay(campusDayKey(isoDate));
    return day.charAt(0).toLocaleLowerCase('pt-BR') + day.slice(1);
}

export function YouInviteCard({ registrationEnd, onModalities, onCreateTeam }: YouInviteCardProps) {
    return (
        <View style={styles.card}>
            <Text variant="eyebrow" color="live">
                Sua história começa aqui
            </Text>
            <Text variant="cardTitle" style={styles.title}>
                Entre num time e o seu primeiro selo já sai.
            </Text>
            <Text variant="calloutRegular" color="textMuted" style={styles.text}>
                {`Inscrições até ${deadline(registrationEnd)}. Dá para entrar pelo convite de um colega ou criar a equipe do seu curso.`}
            </Text>
            <View style={styles.actions}>
                <Button label="Ver modalidades" onPress={onModalities} style={styles.action} />
                <Button label="Criar equipe" variant="secondary" onPress={onCreateTeam} style={styles.action} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginTop: spacing.s22,
        marginHorizontal: spacing.screen,
        padding: spacing.s18,
        borderRadius: radius.r20,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.liveTint,
    },
    title: {
        marginTop: spacing.s6,
    },
    text: {
        marginTop: spacing.s6,
    },
    actions: {
        marginTop: spacing.s14,
        flexDirection: 'row',
        gap: spacing.s8,
    },
    action: {
        flex: 1,
        height: sizes.hit,
        borderRadius: sizes.hit / 2,
        paddingHorizontal: spacing.s8,
    },
});
