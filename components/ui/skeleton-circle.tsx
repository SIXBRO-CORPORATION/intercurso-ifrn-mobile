import { colors } from '@/theme';
import { SkeletonShape } from './skeleton-shape';

export function SkeletonCircle({ size }: { size: number }) {
    return <SkeletonShape width={size} height={size} borderRadius={size / 2} color={colors.skeleton} />;
}
