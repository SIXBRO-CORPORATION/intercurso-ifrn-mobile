import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Pressable, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';

const RETRY_SECONDS = 5;
const STATE_ICON_SIZE = 36;

type OfflineScreenProps = {
    onRetry: () => void;
};

// Primeira abertura sem rede e sem nada em cache. A contagem prova que o app continua tentando;
// quando a rede volta, quem montou esta tela troca para o Início sozinho.
export function OfflineScreen({ onRetry }: OfflineScreenProps) {
    const [secondsLeft, setSecondsLeft] = useState(RETRY_SECONDS);

    useEffect(() => {
        const timer = setInterval(() => {
            setSecondsLeft((current) => {
                if (current > 1) return current - 1;
                onRetry();
                return RETRY_SECONDS;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [onRetry]);

    const retryNow = () => {
        setSecondsLeft(RETRY_SECONDS);
        onRetry();
    };

    return (
        <View style={styles.screen}>
            <Icon name="wifi_off" size={STATE_ICON_SIZE} color={colors.textMuted} />
            <Text variant="stateTitle" align="center" style={styles.title}>
                Sem conexão
            </Text>
            <Text color="textMuted" align="center">
                Confira o Wi-Fi ou os dados móveis.
            </Text>
            <Pressable onPress={retryNow} haptic="press" accessibilityRole="button" style={styles.retry}>
                <Text variant="bodyStrong" color="onLight">
                    Tentar de novo
                </Text>
            </Pressable>
            <Text variant="caption" color="textFaint" tabular accessibilityLiveRegion="polite">
                Tentando sozinho em {secondsLeft} s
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
        paddingHorizontal: spacing.s40,
        backgroundColor: colors.bg,
    },
    title: {
        marginTop: spacing.s4,
    },
    retry: {
        marginTop: spacing.s12,
        height: sizes.hit,
        paddingHorizontal: spacing.s22,
        borderRadius: sizes.hit / 2,
        justifyContent: 'center',
        backgroundColor: colors.text,
    },
});
