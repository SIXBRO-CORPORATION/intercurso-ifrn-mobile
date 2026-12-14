import { StyleSheet, View } from 'react-native';
import { colors, spacing, type ColorToken } from '@/theme';
import { Button } from './button';
import { Icon, type IconName } from './icon/icon';
import { Text } from './text';

type EmptyStateProps = {
    icon: IconName;
    iconColor?: ColorToken;
    title: string;
    message?: string;
    action?: { label: string; onPress: () => void; variant?: 'primary' | 'secondary' };
};

export function EmptyState({ icon, iconColor = 'textFaint', title, message, action }: EmptyStateProps) {
    return (
        <View style={styles.container}>
            <Icon name={icon} size={40} color={colors[iconColor]} />
            <View style={styles.texts}>
                <Text variant="section" align="center">
                    {title}
                </Text>
                {message && (
                    <Text variant="footnote" color="textMuted" align="center">
                        {message}
                    </Text>
                )}
            </View>
            {action && <Button label={action.label} onPress={action.onPress} variant={action.variant ?? 'secondary'} />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: spacing.s16,
        paddingHorizontal: spacing.s32,
        paddingVertical: spacing.s32,
    },
    texts: {
        alignItems: 'center',
        gap: spacing.s6,
    },
});
