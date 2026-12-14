import {
    Figtree_400Regular,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Figtree_800ExtraBold,
} from '@expo-google-fonts/figtree';
import type { TextStyle } from 'react-native';

export const fonts = {
    Figtree_400Regular,
    Figtree_600SemiBold,
    Figtree_700Bold,
    Figtree_800ExtraBold,
};

// Pesos do DS: 400, 600, 700 e 800.
// No Android o peso vem do arquivo da fonte, não de fontWeight: cada peso é uma família.
export const fontFamily = {
    regular: 'Figtree_400Regular',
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
    bodyRegular: { fontFamily: fontFamily.regular, fontSize: 15, lineHeight: 21 },
    callout: { fontFamily: fontFamily.semibold, fontSize: 14, lineHeight: 19 },
    subtitle: { fontFamily: fontFamily.semibold, fontSize: 13, lineHeight: 18 },
    subtitleStrong: { fontFamily: fontFamily.bold, fontSize: 13, lineHeight: 18 },
    footnote: { fontFamily: fontFamily.regular, fontSize: 13, lineHeight: 19 },
    caption: { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 16 },
    captionStrong: { fontFamily: fontFamily.semibold, fontSize: 12, lineHeight: 16 },
    label: { fontFamily: fontFamily.extrabold, fontSize: 13, lineHeight: 16, letterSpacing: em(13, 0.08), textTransform: 'uppercase' },
    badge: { fontFamily: fontFamily.bold, fontSize: 11, lineHeight: 14, letterSpacing: em(11, 0.04) },
    tab: { fontFamily: fontFamily.semibold, fontSize: 10, lineHeight: 12 },
    button: { fontFamily: fontFamily.bold, fontSize: 16, lineHeight: 20 },
    buttonLarge: { fontFamily: fontFamily.extrabold, fontSize: 18, lineHeight: 22 },
    score: { fontFamily: fontFamily.extrabold, fontSize: 64, lineHeight: 68, letterSpacing: em(64, -0.04), fontVariant: ['tabular-nums'] },
} satisfies Record<string, TextStyle>;

export type TextVariant = keyof typeof textStyles;
