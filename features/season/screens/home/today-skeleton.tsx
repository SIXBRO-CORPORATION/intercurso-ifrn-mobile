import { ScrollView, StyleSheet, View } from 'react-native';
import { Skeleton } from '@/components/ui';
import { sizes, spacing } from '@/theme';

const LIVE_TITLE = { width: 84, height: 14 };
const NEXT_TITLE = { width: 96, height: 14 };
const CARD_HEIGHT = 118;
const TIME_BAR = 40;
const CAPTION_BAR = { width: 90, height: 9 };
const ROWS = [
    [150, 120],
    [130, 160],
    [140, 110],
];

// Só o que depende da rede: "Hoje" e a data ficam reais em cima disto.
export function TodaySkeleton() {
    return (
        <Skeleton.Group>
            <View style={styles.liveTitle}>
                <Skeleton.Bar width={LIVE_TITLE.width} height={LIVE_TITLE.height} />
            </View>
            <ScrollView horizontal scrollEnabled={false} contentContainerStyle={styles.cards}>
                <Skeleton.Block width={sizes.liveCard} height={CARD_HEIGHT} />
                <Skeleton.Block width={sizes.liveCard} height={CARD_HEIGHT} />
            </ScrollView>
            <View style={styles.nextTitle}>
                <Skeleton.Bar width={NEXT_TITLE.width} height={NEXT_TITLE.height} />
            </View>
            {ROWS.map(([first, second]) => (
                <View key={first} style={styles.row}>
                    <View style={styles.time}>
                        <Skeleton.Bar width={TIME_BAR} />
                    </View>
                    <Skeleton.Stack gap={spacing.s8}>
                        <Skeleton.Bar width={first} />
                        <Skeleton.Bar width={second} />
                        <Skeleton.Block width={CAPTION_BAR.width} height={CAPTION_BAR.height} borderRadius={CAPTION_BAR.height / 2} />
                    </Skeleton.Stack>
                </View>
            ))}
        </Skeleton.Group>
    );
}

const styles = StyleSheet.create({
    liveTitle: {
        paddingTop: spacing.s28,
        paddingBottom: spacing.s12,
        paddingHorizontal: spacing.screen,
    },
    cards: {
        gap: spacing.s10,
        paddingHorizontal: spacing.screen,
    },
    nextTitle: {
        paddingTop: spacing.s32,
        paddingBottom: spacing.s8,
        paddingHorizontal: spacing.screen,
    },
    row: {
        flexDirection: 'row',
        gap: spacing.s12,
        paddingVertical: spacing.s14,
        paddingHorizontal: spacing.screen,
    },
    time: {
        width: sizes.rowTimeColumn,
    },
});
