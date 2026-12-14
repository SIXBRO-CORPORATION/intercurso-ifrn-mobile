import { Text as NativeText, type TextProps as NativeTextProps, type TextStyle, type StyleProp } from 'react-native';
import { colors, textStyles, type ColorToken, type TextVariant } from '@/theme';

type TextProps = Omit<NativeTextProps, 'style'> & {
    variant?: TextVariant;
    color?: ColorToken;
    align?: TextStyle['textAlign'];
    // Números que mudam (placar, relógio, contagem) não podem "pular" de largura.
    tabular?: boolean;
    style?: StyleProp<TextStyle>;
};

export function Text({ variant = 'body', color = 'text', align, tabular, style, ...rest }: TextProps) {
    return (
        <NativeText
            {...rest}
            maxFontSizeMultiplier={1.4}
            style={[
                textStyles[variant],
                { color: colors[color] },
                align && { textAlign: align },
                tabular && { fontVariant: ['tabular-nums'] },
                style,
            ]}
        />
    );
}
