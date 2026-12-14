import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { colors, radius, spacing } from '@/theme';

const PILL_HEIGHT = 28;
const AXIS_WIDTH = 1;

export function TimelineHeader({ label }: { label: string }) {
    return (
        <View style={styles.header}>
            <View style={styles.axis} />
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
    axis: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: '50%',
        width: AXIS_WIDTH,
        backgroundColor: colors.divider,
    },
    pill: {
        height: PILL_HEIGHT,
        justifyContent: 'center',
        paddingHorizontal: spacing.s12,
        borderRadius: radius.r14,
        borderWidth: AXIS_WIDTH,
        borderColor: colors.raisedAlt,
        backgroundColor: colors.bg,
    },
});
