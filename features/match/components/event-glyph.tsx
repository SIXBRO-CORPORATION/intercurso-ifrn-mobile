import { StyleSheet, View } from 'react-native';
import { Icon } from '@/components/ui';
import { colors, radius } from '@/theme';
import type { LiveEvent } from '../live-timeline';

const GOAL_ICON = 20;
const CARD = { width: 10, height: 14 };

export function EventGlyph({ event }: { event: LiveEvent }) {
    if (event.event_type === 'CARD_YELLOW' || event.event_type === 'CARD_RED') {
        return <View style={[styles.card, event.event_type === 'CARD_RED' ? styles.red : styles.yellow]} />;
    }
    const icon = event.event_type === 'PENALTY_MISS' ? 'close' : event.event_type === 'POINT' ? 'sports_volleyball' : 'sports_soccer';
    return <Icon name={icon} size={GOAL_ICON} color={event.annulled ? colors.textDisabled : colors.text} />;
}

const styles = StyleSheet.create({
    card: {
        width: CARD.width,
        height: CARD.height,
        borderRadius: radius.r2,
    },
    yellow: {
        backgroundColor: colors.cardYellow,
    },
    red: {
        backgroundColor: colors.danger,
    },
});
