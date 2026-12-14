import { createContext } from 'react';
import type { SharedValue } from 'react-native-reanimated';

export const SkeletonPulseContext = createContext<SharedValue<number> | null>(null);
