import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon, Text, type IconName } from '@/components/ui';
import { colors, radius, sizes, spacing } from '@/theme';
import type { LiveChannelState } from '@/types/realtime';

const UPDATED_MS = 2000;
const PILL_ICON = 15;

type LiveStatusPillProps = {
    state: LiveChannelState;
    reconnectedAt: number | null;
};

function pillFor(state: LiveChannelState, updated: boolean): { icon: IconName; label: string } | null {
    if (state === 'connecting') return { icon: 'sync', label: 'Conectando…' };
    if (state === 'reconnecting') return { icon: 'sync', label: 'Reconectando…' };
    if (state === 'crowded') return { icon: 'schedule', label: 'Atualiza a cada 15 s' };
    if (state === 'open' && updated) return { icon: 'check', label: 'Atualizado agora' };
    return null;
}

// O que o canal está fazendo, embaixo do relógio. Some quando está tudo normal.
export function LiveStatusPill({ state, reconnectedAt }: LiveStatusPillProps) {
    const [updated, setUpdated] = useState(false);

    useEffect(() => {
        if (reconnectedAt === null) return;
        setUpdated(true);
        const timer = setTimeout(() => setUpdated(false), UPDATED_MS);
        return () => clearTimeout(timer);
    }, [reconnectedAt]);

    const pill = pillFor(state, updated);
    if (!pill) return null;

    return (
        <View style={styles.pill} accessibilityLiveRegion="polite">
            <Icon name={pill.icon} size={PILL_ICON} color={colors.textSoft} />
            <Text variant="captionStrong" color="textSoft">
                {pill.label}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    pill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.s6,
        height: sizes.statusPill,
        paddingHorizontal: spacing.s10,
        borderRadius: radius.pill,
        backgroundColor: colors.field,
    },
});
