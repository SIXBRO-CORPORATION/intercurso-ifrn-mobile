import { StyleSheet, View } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { colors, opacity, sizes } from '@/theme';

export function YouGlow() {
    return (
        <View pointerEvents="none" style={styles.glow}>
            <Svg width="100%" height="100%">
                <Defs>
                    <RadialGradient id="you-glow" cx="50%" cy="0%" rx="90%" ry="70%">
                        <Stop offset="0" stopColor={colors.live} stopOpacity={opacity.glow} />
                        <Stop offset="0.7" stopColor={colors.live} stopOpacity={opacity.clear} />
                    </RadialGradient>
                </Defs>
                <Rect width="100%" height="100%" fill="url(#you-glow)" />
            </Svg>
        </View>
    );
}

const styles = StyleSheet.create({
    glow: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: sizes.profileGlow,
    },
});
