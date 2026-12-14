import { StyleSheet, View } from 'react-native';
import { IconButton } from '@/components/ui';
import { sizes, spacing } from '@/theme';

const BACK_ICON = 30;
const SHARE_ICON = 22;

type MatchTopBarProps = {
    onBack: () => void;
    onShare: () => void;
};

export function MatchTopBar({ onBack, onShare }: MatchTopBarProps) {
    return (
        <View style={styles.bar}>
            <IconButton icon="chevron_left" size={BACK_ICON} onPress={onBack} accessibilityLabel="Voltar" />
            <IconButton icon="ios_share" size={SHARE_ICON} onPress={onShare} accessibilityLabel="Compartilhar partida" />
        </View>
    );
}

const styles = StyleSheet.create({
    bar: {
        height: sizes.hit,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.s12,
    },
});
