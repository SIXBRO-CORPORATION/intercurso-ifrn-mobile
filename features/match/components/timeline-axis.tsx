import { StyleSheet, View } from 'react-native';
import { colors } from '@/theme';

const AXIS_WIDTH = 1;

/** Vertical line through the middle of a timeline row, centered by layout (a `left: '50%'` offset drifts on device). */
export function TimelineAxis() {
    return (
        <View pointerEvents="none" style={styles.track}>
            <View style={styles.line} />
        </View>
    );
}

const styles = StyleSheet.create({
    track: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    line: {
        flex: 1,
        width: AXIS_WIDTH,
        backgroundColor: colors.divider,
    },
});
