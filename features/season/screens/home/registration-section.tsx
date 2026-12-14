import { router } from 'expo-router';
import { Linking, StyleSheet, View } from 'react-native';
import { Button, ProgressBar } from '@/components/ui';
import { spacing } from '@/theme';
import type { SeasonSummary } from '@/types/season';
import { daysLeft, formatDayMonth } from '@/utils/campus-calendar';
import { resolveDocumentUrl } from '@/utils/remote-document';
import { DayHeading } from './day-heading';
import { ModalityList } from './modality-list';

const PROGRESS_HEIGHT = 4;

function deadlineText(endDate: string): string {
    const left = daysLeft(endDate);
    const tail = left === 0 ? 'termina hoje' : left === 1 ? 'falta 1 dia' : `faltam ${left} dias`;
    return `Até ${formatDayMonth(endDate)} (${tail})`;
}

// Quanto do prazo já passou, de 0 a 1.
function elapsed(start: string | null | undefined, end: string, now = Date.now()): number {
    const from = start ? new Date(start).getTime() : now;
    const to = new Date(end).getTime();
    if (to <= from) return 1;
    return Math.min(1, Math.max(0, (now - from) / (to - from)));
}

// REGISTRATION_OPEN: o Início vira um convite para jogar. REGISTRATION_CLOSED: o mesmo layout, sem o convite.
export function RegistrationSection({ season }: { season: SeasonSummary }) {
    const open = season.status === 'REGISTRATION_OPEN';
    const end = season.registration_end_date;

    return (
        <View>
            <DayHeading
                tone="status"
                title={open ? 'Inscrições abertas' : 'Inscrições encerradas'}
                subtitle={open && end ? deadlineText(end) : 'Chaveamento em preparação'}
            />
            {open && end ? (
                <View style={styles.progress}>
                    <ProgressBar value={elapsed(season.registration_start_date, end)} height={PROGRESS_HEIGHT} />
                </View>
            ) : null}
            {open ? (
                <Button
                    label="Inscrever minha equipe"
                    variant="live"
                    // O fluxo de inscrição (Fluxos 3 e 6) ainda não existe: por enquanto leva para Você.
                    onPress={() => router.navigate('/you' as never)}
                    style={styles.cta}
                />
            ) : null}
            {season.rules_document ? (
                <Button
                    label="Ler o regulamento"
                    icon="description"
                    variant="text"
                    onPress={() => Linking.openURL(resolveDocumentUrl(season.rules_document as string)).catch(() => undefined)}
                    style={open ? styles.rules : styles.cta}
                />
            ) : null}
            <ModalityList seasonId={season.season_id} />
        </View>
    );
}

const styles = StyleSheet.create({
    progress: {
        marginTop: spacing.s16,
        marginHorizontal: spacing.screen,
    },
    cta: {
        marginTop: spacing.s24,
        marginHorizontal: spacing.screen,
    },
    rules: {
        marginTop: spacing.s10,
        marginHorizontal: spacing.screen,
    },
});
