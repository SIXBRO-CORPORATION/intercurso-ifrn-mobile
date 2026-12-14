import type { DimensionValue } from 'react-native';
import { colors } from '@/theme';
import { SkeletonShape } from './skeleton-shape';

const DEFAULT_HEIGHT = 12;

export function SkeletonBar({ width, height = DEFAULT_HEIGHT }: { width: DimensionValue; height?: number }) {
    return <SkeletonShape width={width} height={height} borderRadius={height / 2} color={colors.skeleton} />;
}
