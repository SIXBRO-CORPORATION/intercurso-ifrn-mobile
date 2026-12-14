import { StyleSheet, View } from 'react-native';
import { Skeleton, Text } from '@/components/ui';
import { useModalities } from '@/hooks/useModalities';
import { colors, spacing } from '@/theme';
import type { ModalitySummaryResponse } from '@/types/modality-list';
import { SectionHeading } from './section-heading';

const SKELETON_ROWS = 4;
const SKELETON_ROW_HEIGHT = 46;

// "5 a 10 atletas"; misto: "6 a 12, misto".
function athletes(modality: ModalitySummaryResponse): string {
    const range = `${modality.min_members} a ${modality.max_members}`;
    return modality.gender_mode === 'MIXED' ? `${range}, misto` : `${range} atletas`;
}

export function ModalityList({ seasonId }: { seasonId: string }) {
    const { data } = useModalities(seasonId);
    const modalities = data?.filter((modality) => modality.active);

    return (
        <View>
            <SectionHeading title="Modalidades" spacingTop="sm" />
            {modalities ? (
                modalities.map((modality, index) => (
                    <View key={modality.modality_id} style={[styles.row, index > 0 && styles.divider]}>
                        <Text variant="body">{modality.name}</Text>
                        <Text variant="subtitle" color="textMuted">
                            {athletes(modality)}
                        </Text>
                    </View>
                ))
            ) : (
                <Skeleton.Group>
                    <View style={styles.skeleton}>
                        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
                            <Skeleton.Block key={index} height={SKELETON_ROW_HEIGHT} />
                        ))}
                    </View>
                </Skeleton.Group>
            )}
        </View>
    );
}

const ROW_PADDING = 13;

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: ROW_PADDING,
        paddingHorizontal: spacing.screen,
    },
    divider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.hairline,
    },
    skeleton: {
        gap: spacing.s4,
        paddingHorizontal: spacing.screen,
    },
});
