import { StyleSheet, View } from 'react-native';
import { Button, Sheet, Text } from '@/components/ui';
import { spacing } from '@/theme';
import { LOGIN_FAILED_COPY, expiredCopy, loginCopy, type LoginReason } from '../login-reasons';
import { LoginRequestIcon } from './login-request-icon';
import { OfflineHint } from './offline-hint';

export type LoginRequestMode = 'ask' | 'expired' | 'failed';

type LoginRequestSheetProps = {
    visible: boolean;
    reason: LoginReason | null;
    mode: LoginRequestMode;
    expiredName: string | null;
    offline: boolean;
    originId?: string;
    onLogin: () => void;
    onClose: () => void;
};

export function LoginRequestSheet({
    visible,
    reason,
    mode,
    expiredName,
    offline,
    originId,
    onLogin,
    onClose,
}: LoginRequestSheetProps) {
    if (!reason) return null;

    const copy = loginCopy(reason);
    const expired = mode === 'expired' && expiredName ? expiredCopy(expiredName, reason) : null;
    const failed = mode === 'failed';
    const title = failed ? LOGIN_FAILED_COPY.title : (expired?.title ?? copy.title);
    const text = failed ? LOGIN_FAILED_COPY.text : (expired?.text ?? copy.text);

    return (
        <Sheet visible={visible} onClose={onClose} originId={originId}>
            <View style={styles.content}>
                {expired && expiredName ? (
                    <LoginRequestIcon name={expiredName} />
                ) : (
                    <LoginRequestIcon icon={failed ? LOGIN_FAILED_COPY.icon : copy.icon} />
                )}
                <Text variant="headline" style={styles.title} accessibilityRole="header">
                    {title}
                </Text>
                <Text variant="bodyRegular" color="textMuted" style={styles.text}>
                    {text}
                </Text>
                <Button
                    label={failed ? 'Tentar de novo' : 'Entrar com SUAP'}
                    variant={offline ? 'blocked' : 'primary'}
                    onPress={onLogin}
                    style={styles.login}
                />
                {offline && <OfflineHint />}
                <Button label="Agora não" variant="text" onPress={onClose} style={styles.later} />
                {mode === 'ask' && (
                    <Text variant="caption" color="textFaint" style={styles.footer}>
                        Ver jogos continua liberado sem conta.
                    </Text>
                )}
            </View>
        </Sheet>
    );
}

const styles = StyleSheet.create({
    content: {
        alignItems: 'center',
        paddingTop: spacing.s24,
    },
    title: {
        marginTop: spacing.s16,
        textAlign: 'center',
    },
    text: {
        marginTop: spacing.s8,
        textAlign: 'center',
    },
    login: {
        marginTop: spacing.s24,
        alignSelf: 'stretch',
    },
    later: {
        marginTop: spacing.s6,
        alignSelf: 'stretch',
    },
    footer: {
        marginTop: spacing.s6,
        textAlign: 'center',
    },
});
