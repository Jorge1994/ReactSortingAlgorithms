import type { AlgorithmKey } from './registry';

export const bitonicArraySizes = [16, 32, 64] as const;

interface VisualizationOptions {
  defaultSize: number;
  minSize: number;
  maxSize: number;
  allowedSizes?: readonly number[];
  minValue: number;
  maxValue: number;
}

const standardOptions: VisualizationOptions = {
  defaultSize: 15,
  minSize: 5,
  maxSize: 100,
  minValue: 1,
  maxValue: 100,
};

const compactValueOptions: VisualizationOptions = {
  ...standardOptions,
  maxSize: 50,
  minValue: 5,
  maxValue: 50,
};

const overrides: Partial<Record<AlgorithmKey, VisualizationOptions>> = {
  'bitonic-sort': {
    ...standardOptions,
    defaultSize: bitonicArraySizes[0],
    minSize: bitonicArraySizes[0],
    maxSize: bitonicArraySizes[2],
    allowedSizes: bitonicArraySizes,
  },
  'bogo-sort': { ...standardOptions, defaultSize: 4, minSize: 3, maxSize: 5 },
  'stooge-sort': { ...standardOptions, defaultSize: 10, maxSize: 12 },
  'counting-sort': compactValueOptions,
  'bucket-sort': compactValueOptions,
};

export function getVisualizationOptions(algorithm: AlgorithmKey) {
  return overrides[algorithm] ?? standardOptions;
}

export function normalizeArraySize(size: number, options: VisualizationOptions) {
  if (options.allowedSizes) {
    return options.allowedSizes.includes(size) ? size : options.defaultSize;
  }
  return Math.max(options.minSize, Math.min(options.maxSize, size));
}
