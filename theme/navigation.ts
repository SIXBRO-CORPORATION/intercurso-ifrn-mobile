import { DarkTheme, type Theme } from 'expo-router/react-navigation';
import { colors } from './colors';

export const navigationTheme: Theme = {
    ...DarkTheme,
    colors: {
        ...DarkTheme.colors,
        primary: colors.live,
        background: colors.bg,
        card: colors.bg,
        text: colors.text,
        border: colors.border,
        notification: colors.live,
    },
};
