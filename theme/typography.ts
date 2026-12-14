import {
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Figtree_800ExtraBold,
} from '@expo-google-fonts/figtree';
import type { TextStyle } from 'react-native';

export const fonts = {
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Figtree_800ExtraBold,
};

// Pesos do DS: 400, 500 (time perdedor, "A definir"), 600, 700 e 800.
// No Android o peso vem do arquivo da fonte, não de fontWeight: cada peso é uma família.
export const fontFamily = {
    regular: 'Figtree_400Regular',
    medium: 'Figtree_500Medium',
    semibold: 'Figtree_600SemiBold',
    bold: 'Figtree_700Bold',
    extrabold: 'Figtree_800ExtraBold',
} as const;

const em = (size: number, value: number) => size * value;

export const textStyles = {
    display: { fontFamily: fontFamily.extrabold, fontSize: 34, lineHeight: 40, letterSpacing: em(34, -0.02) },
    title: { fontFamily: fontFamily.extrabold, fontSize: 28, lineHeight: 34, letterSpacing: em(28, -0.02) },
    headline: { fontFamily: fontFamily.extrabold, fontSize: 22, lineHeight: 26 },
    // Título de estado de tela inteira (sem conexão, sem temporada, dia vazio).
    stateTitle: { fontFamily: fontFamily.bold, fontSize: 20, lineHeight: 24 },
    section: { fontFamily: fontFamily.bold, fontSize: 17, lineHeight: 22 },
    bodyStrong: { fontFamily: fontFamily.bold, fontSize: 15, lineHeight: 20 },
    body: { fontFamily: fontFamily.semibold, fontSize: 15, lineHeight: 20 },
    // Time que perdeu e lugar "A definir": mesmo tamanho do corpo, peso menor.
    bodyMedium: { fontFamily: fontFamily.medium, fontSize: 15, lineHeight: 20 },
    bodyRegular: { fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 21 },
    callout: { fontFamily: fontFamily.semibold, fontSize: 14, lineHeight: 19 },
    calloutStrong: { fontFamily: fontFamily.bold, fontSize: 14, lineHeight: 19 },
    calloutRegular: { fontFamily: fontFamily.regular, fontSize: 14, lineHeight: 19 },
    subtitle: { fontFamily: fontFamily.semibold, fontSize: 13, lineHeight: 18 },
    subtitleStrong: { fontFamily: fontFamily.bold, fontSize: 13, lineHeight: 18 },
    footnote: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 19 },
    caption: { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 16 },
    captionStrong: { fontFamily: fontFamily.semibold, fontSize: 12, lineHeight: 16 },
    label: { fontFamily: fontFamily.extrabold, fontSize: 13, lineHeight: 16, letterSpacing: em(13, 0.08), textTransform: 'uppercase' },
    badge: { fontFamily: fontFamily.bold, fontSize: 11, lineHeight: 14, letterSpacing: em(11, 0.04) },
    // Dia da semana na faixa de dias ("QUI").
    weekday: { fontFamily: fontFamily.semibold, fontSize: 11, lineHeight: 14 },
    // Modalidade embaixo do horário na lista de jogos.
    meta: { fontFamily: fontFamily.regular, fontSize: 11, lineHeight: 14 },
    // Horário/relógio na coluna da esquerda da linha de jogo.
    rowTime: { fontFamily: fontFamily.bold, fontSize: 13, lineHeight: 20, fontVariant: ['tabular-nums'] },
    // Dia na faixa de dias de Jogos.
    dayNumber: { fontFamily: fontFamily.semibold, fontSize: 16, lineHeight: 20 },
    dayNumberStrong: { fontFamily: fontFamily.bold, fontSize: 16, lineHeight: 20 },
    // Sigla do curso no escudo pequeno (26) e grande (64); "?" do lugar a definir.
    markSmall: { fontFamily: fontFamily.bold, fontSize: 10, lineHeight: 12 },
    markMedium: { fontFamily: fontFamily.bold, fontSize: 12, lineHeight: 14 },
    markLarge: { fontFamily: fontFamily.bold, fontSize: 20, lineHeight: 24 },
    markUnknown: { fontFamily: fontFamily.semibold, fontSize: 22, lineHeight: 26 },
    // Placar do card ao vivo do Início.
    scoreCard: { fontFamily: fontFamily.bold, fontSize: 20, lineHeight: 24, fontVariant: ['tabular-nums'] },
    // Placar do topo da partida encerrada.
    scoreHero: { fontFamily: fontFamily.extrabold, fontSize: 40, lineHeight: 46, letterSpacing: em(40, -0.02), fontVariant: ['tabular-nums'] },
    // Placar da partida ao vivo (Fluxo 2): maior que o da encerrada, o placar é o centro da tela.
    scoreLive: { fontFamily: fontFamily.extrabold, fontSize: 44, lineHeight: 48, letterSpacing: em(44, -0.02), fontVariant: ['tabular-nums'] },
    scoreLiveSeparator: { fontFamily: fontFamily.semibold, fontSize: 44, lineHeight: 48 },
    markLive: { fontFamily: fontFamily.bold, fontSize: 18, lineHeight: 22 },
    captionBold: { fontFamily: fontFamily.bold, fontSize: 12, lineHeight: 16 },
    toastTitle: { fontFamily: fontFamily.extrabold, fontSize: 13, lineHeight: 18, letterSpacing: em(13, 0.04) },
    toastText: { fontFamily: fontFamily.medium, fontSize: 13, lineHeight: 18 },
    tab: { fontFamily: fontFamily.semibold, fontSize: 10, lineHeight: 12 },
    button: { fontFamily: fontFamily.bold, fontSize: 16, lineHeight: 20 },
    buttonLarge: { fontFamily: fontFamily.extrabold, fontSize: 18, lineHeight: 22 },
    score: { fontFamily: fontFamily.extrabold, fontSize: 64, lineHeight: 68, letterSpacing: em(64, -0.04), fontVariant: ['tabular-nums'] },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof textStyles;
