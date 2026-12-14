import { StyleSheet, View } from 'react-native';
import { Button, Icon, Sheet, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';

type LogoutSheetProps = {
    visible: boolean;
    pending: boolean;
    onConfirm: () => void;
    onClose: () => void;
};

export function LogoutSheet({ visible, pending, onConfirm, onClose }: LogoutSheetProps) {
    return (
        <Sheet visible={visible} onClose={onClose} placement="docked">
            <View style={styles.icon} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
                <Icon name="logout" size={sizes.iconPanel} color={colors.dangerText} />
            </View>
            <Text variant="headline" style={styles.title} accessibilityRole="header">
                Sair da conta?
            </Text>
            <Text variant="bodyRegular" color="textMuted" style={styles.text}>
                Você continua vendo todos os jogos, mas para de receber avisos neste aparelho.
            </Text>
            <Button
                label="Sair da conta"
                variant="danger"
                pending={pending}
                onPress={onConfirm}
                style={styles.confirm}
            />
            <Button label="Cancelar" variant="text" onPress={onClose} style={styles.cancel} />
        </Sheet>
    );
}

const styles = StyleSheet.create({
    icon: {
        marginTop: spacing.s22,
        width: sizes.panelIcon,
        height: sizes.panelIcon,
        borderRadius: sizes.panelIcon / 2,
        backgroundColor: colors.dangerTint,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        marginTop: spacing.s16,
    },
    text: {
        marginTop: spacing.s6,
    },
    confirm: {
        marginTop: spacing.s24,
    },
    cancel: {
        marginTop: spacing.s6,
    },
});
