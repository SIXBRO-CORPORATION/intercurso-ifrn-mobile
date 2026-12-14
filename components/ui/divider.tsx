import { StyleSheet, View } from 'react-native';
import { colors } from '@/theme';

type DividerProps = {
    inset?: number;
};

export function Divider({ inset = 0 }: DividerProps) {
    return <View style={[styles.line, { marginLeft: inset }]} />;
}

const styles = StyleSheet.create({
    line: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: colors.divider,
    },
});
