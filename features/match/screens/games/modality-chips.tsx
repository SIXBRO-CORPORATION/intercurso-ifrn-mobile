import { ScrollView, StyleSheet } from 'react-native';
import { Chip } from '@/components/ui';
import { spacing } from '@/theme';
import type { ModalitySummaryResponse } from '@/types/modality-list';

type ModalityChipsProps = {
    modalities: ModalitySummaryResponse[];
    selectedId: string | null;
    onSelect: (modalityId: string | null) => void;
};

export function ModalityChips({ modalities, selectedId, onSelect }: ModalityChipsProps) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chips}
            style={styles.scroll}
            accessibilityRole="radiogroup"
        >
            <Chip label="Todas" selected={selectedId === null} onPress={() => onSelect(null)} />
            {modalities.map((modality) => (
                <Chip
                    key={modality.modality_id}
                    label={modality.name}
                    selected={selectedId === modality.modality_id}
                    onPress={() => onSelect(modality.modality_id)}
                />
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 0,
    },
    chips: {
        gap: spacing.s8,
        paddingVertical: spacing.s12,
        paddingHorizontal: spacing.screen,
    },
});
