import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';
import { TimelineAxis } from './timeline-axis';

const PILL_HEIGHT = 28;
const PILL_BORDER = 1;

export function TimelineHeader({ label }: { label: string }) {
    return (
        <View style={styles.header}>
            <TimelineAxis />
            <View style={styles.pill}>
                <Text variant="captionBold" color="textSoft">
                    {label}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        paddingVertical: spacing.s10,
    },
    pill: {
        height: PILL_HEIGHT,
        justifyContent: 'center',
        paddingHorizontal: spacing.s12,
        borderRadius: radius.r14,
        borderWidth: PILL_BORDER,
        borderColor: colors.raisedAlt,
        backgroundColor: colors.bg,
    },
});
