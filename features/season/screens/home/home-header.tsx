import { router } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';
import { MorphSource } from '@/components/motion';
import { IconButton, Skeleton, Text } from '@/components/ui';
import { sizes, spacing } from '@/theme';
import { CAMPUS_NAME, LOGO_ASPECT, LOGO_SOURCE } from '../../constants';

const LOGO_HEIGHT = 30;
const PERSON_ICON = 20;
const NAME_BAR = { width: 110, height: 12 };
const CAMPUS_BAR = { width: 70, height: 9 };

type HomeHeaderProps = {
    // null enquanto a temporada carrega: o logo já aparece, o nome vira skeleton.
    seasonName: string | null;
};

export function HomeHeader({ seasonName }: HomeHeaderProps) {
    return (
        <View style={styles.header}>
            <View style={styles.brand}>
                {/* Alvo do splash: o logo da abertura encolhe até aqui. */}
                <MorphSource id="home-logo">
                    <Image source={LOGO_SOURCE} style={styles.logo} accessibilityIgnoresInvertColors />
                </MorphSource>
                {seasonName ? (
                    <View>
                        <Text variant="bodyStrong" numberOfLines={1}>
                            {seasonName}
                        </Text>
                        <Text variant="caption" color="textMuted">
                            {CAMPUS_NAME}
                        </Text>
                    </View>
                ) : (
                    <Skeleton.Group>
                        <Skeleton.Stack gap={spacing.s6}>
                            <Skeleton.Bar width={NAME_BAR.width} height={NAME_BAR.height} />
                            <Skeleton.Bar width={CAMPUS_BAR.width} height={CAMPUS_BAR.height} />
                        </Skeleton.Stack>
                    </Skeleton.Group>
                )}
            </View>
            <IconButton
                icon="person"
                tone="raised"
                color="textMuted"
                size={PERSON_ICON}
                onPress={() => router.navigate('/you' as never)}
                accessibilityLabel="Você"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        height: sizes.hit,
        marginTop: spacing.s4,
        paddingHorizontal: spacing.screen,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    brand: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s10,
    },
    logo: {
        height: LOGO_HEIGHT,
        width: LOGO_HEIGHT * LOGO_ASPECT,
    },
});
