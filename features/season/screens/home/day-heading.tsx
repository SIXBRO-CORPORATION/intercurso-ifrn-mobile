import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui';
import { spacing } from '@/theme';

type DayHeadingProps = {
    title: string;
    subtitle: string;
    // Telas de status da temporada usam subtítulo maior e mais espaço (Inscrições, Fim de temporada).
    tone?: 'day' | 'status';
};

export function DayHeading({ title, subtitle, tone = 'day' }: DayHeadingProps) {
    const status = tone === 'status';
    return (
        <View style={[styles.heading, status ? styles.status : styles.day]}>
            <Text variant="title">{title}</Text>
            <Text variant={status ? 'bodyRegular' : 'footnote'} color="textMuted">
                {subtitle}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    heading: {
        paddingHorizontal: spacing.screen,
    },
    day: {
        paddingTop: spacing.s20,
        gap: spacing.s2,
    },
    status: {
        paddingTop: spacing.s24,
        gap: spacing.s6,
    },
});
