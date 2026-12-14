import { StyleSheet, View } from 'react-native';
import { Pressable, Text } from '@/components/ui';
import { colors, sizes, spacing } from '@/theme';

type SectionHeadingProps = {
    title: string;
    // "Ao vivo" ganha o ponto verde (cinza quando está sem conexão).
    dot?: 'live' | 'off';
    link?: { label: string; onPress: () => void };
    spacingTop?: 'sm' | 'md' | 'lg';
};

export function SectionHeading({ title, dot, link, spacingTop = 'lg' }: SectionHeadingProps) {
    return (
        <View style={[styles.row, TOP[spacingTop]]}>
            <View style={styles.title}>
                {dot ? (
                    <View style={[styles.halo, dot === 'live' && styles.haloLive]}>
                        <View style={[styles.dot, dot === 'live' ? styles.dotLive : styles.dotOff]} />
                    </View>
                ) : null}
                <Text variant="section">{title}</Text>
            </View>
            {link ? (
                <Pressable onPress={link.onPress} haptic="none" accessibilityRole="link" hitSlop={spacing.s12}>
                    <Text variant="subtitle" color="textMuted">
                        {link.label}
                    </Text>
                </Pressable>
            ) : null}
        </View>
    );
}

const HALO = 4;
const TOP = {
    sm: { paddingTop: spacing.s24 },
    md: { paddingTop: spacing.s28 },
    lg: { paddingTop: spacing.s32 },
} as const;

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.screen,
        paddingBottom: spacing.s4,
    },
    title: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s8,
    },
    dot: {
        width: sizes.liveDot,
        height: sizes.liveDot,
        borderRadius: sizes.liveDot / 2,
    },
    // O halo ocupa 4 dp em volta do ponto sem empurrar o título (margem negativa).
    halo: {
        margin: -HALO,
        padding: HALO,
        borderRadius: sizes.liveDot / 2 + HALO,
    },
    haloLive: {
        backgroundColor: colors.liveHalo,
    },
    dotLive: {
        backgroundColor: colors.live,
    },
    dotOff: {
        backgroundColor: colors.textDisabled,
    },
});
