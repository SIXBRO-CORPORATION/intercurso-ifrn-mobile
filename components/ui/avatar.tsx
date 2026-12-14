import { Image, StyleSheet, View } from 'react-native';
import { colors, fontFamily, sizes, type ColorToken } from '@/theme';
import { Text } from './text';

type AvatarProps = {
    initials: string;
    imageUrl?: string | null;
    size?: number;
    tone?: 'raised' | 'live' | 'monitor';
};

const palette: Record<NonNullable<AvatarProps['tone']>, { bg: ColorToken; fg: ColorToken }> = {
    raised: { bg: 'raised', fg: 'text' },
    live: { bg: 'live', fg: 'onLive' },
    monitor: { bg: 'monitor', fg: 'onLight' },
};

export function Avatar({ initials, imageUrl, size = sizes.avatar, tone = 'raised' }: AvatarProps) {
    const { bg, fg } = palette[tone];
    const shape = { width: size, height: size, borderRadius: size / 2 };

    if (imageUrl) {
        return <Image source={{ uri: imageUrl }} style={[shape, styles.image]} accessibilityIgnoresInvertColors />;
    }

    return (
        <View style={[shape, styles.base, { backgroundColor: colors[bg] }]}>
            <Text
                variant="subtitle"
                color={fg}
                style={{ fontFamily: fontFamily.extrabold, fontSize: Math.round(size * 0.33) }}
            >
                {initials.slice(0, 2).toUpperCase()}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    base: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: {
        backgroundColor: colors.raised,
    },
});
