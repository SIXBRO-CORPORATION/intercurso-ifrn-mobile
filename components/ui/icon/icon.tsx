import { memo } from 'react';
import Svg, { Path } from 'react-native-svg';
import { colors, sizes } from '@/theme';
import { iconPaths, type IconName } from './icon-paths';

type IconProps = {
    name: IconName;
    size?: number;
    color?: string;
    // Preenchido = estado ativo (aba selecionada, item marcado), como o FILL 1 do protótipo.
    filled?: boolean;
};

export const Icon = memo(function Icon({ name, size = sizes.icon, color = colors.text, filled = false }: IconProps) {
    const glyph = iconPaths[name];

    return (
        <Svg width={size} height={size} viewBox="0 -960 960 960" accessible={false} pointerEvents="none">
            <Path d={filled ? glyph.fill : glyph.outline} fill={color} />
        </Svg>
    );
});

export type { IconName };
