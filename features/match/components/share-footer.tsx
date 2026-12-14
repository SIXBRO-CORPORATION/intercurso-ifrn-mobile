import { StyleSheet, View } from 'react-native';
import { Button } from '@/components/ui';
import { sizes, spacing } from '@/theme';

const FOOTER_BOTTOM = 40;
// Espaço no fim da rolagem para o botão fixo não cobrir o último lance.
export const SHARE_FOOTER_SPACE = sizes.button + FOOTER_BOTTOM;

export function ShareFooter({ onPress }: { onPress: () => void }) {
    return (
        <View style={styles.footer}>
            <Button label="Compartilhar resultado" icon="ios_share" onPress={onPress} />
        </View>
    );
}

const styles = StyleSheet.create({
    footer: {
        position: 'absolute',
        left: spacing.screen,
        right: spacing.screen,
        bottom: FOOTER_BOTTOM,
    },
});
