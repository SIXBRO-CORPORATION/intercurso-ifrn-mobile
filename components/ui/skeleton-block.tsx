import type { DimensionValue } from 'react-native';
import { colors, radius } from '@/theme';
import { SkeletonShape } from './skeleton-shape';

type SkeletonBlockProps = {
    width?: DimensionValue;
    height: number;
    borderRadius?: number;
};

export function SkeletonBlock({ width = '100%', height, borderRadius = radius.card }: SkeletonBlockProps) {
    return <SkeletonShape width={width} height={height} borderRadius={borderRadius} color={colors.surface} />;
}
