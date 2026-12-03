import type { SortStep } from '../../types';
import { createSortingAlgorithm } from './templateAlgorithm';
import { bogoSortInfo } from '../info/bogoSortInfo';

/**
 * Fisher-Yates shuffle that records swap steps for visualization
 */
function fisherYatesShuffle(arr: number[], steps: SortStep[], comparisons: number, swaps: number) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    if (i !== j) {
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
      swaps++;
      steps.push({
        type: 'swap',
        indices: [i, j],
        array: [...arr],
        metadata: { comparisons, swaps, currentPhase: `shuffle-swap-${swaps}` }
      });
    }
  }
  return swaps;
}

const bogoSortFunction = (arr: number[]): SortStep[] => {
  const startTime = performance.now();
  const steps: SortStep[] = [];
  const array = [...arr];
  let comparisons = 0;
  let swaps = 0;

  const maxAttempts = 100;
  let attempts = 0;

  const isSortedWithSteps = (a: number[]) => {
    for (let i = 1; i < a.length; i++) {
      comparisons++;
      steps.push({
        type: 'compare',
        indices: [i - 1, i],
        array: [...a],
        metadata: { comparisons, swaps, currentPhase: `check-${i - 1}-${i}` }
      });
      if (a[i - 1] > a[i]) return false;
    }
    return true;
  };

  let sorted = isSortedWithSteps(array);
  while (!sorted && attempts < maxAttempts) {
    attempts++;
    swaps = fisherYatesShuffle(array, steps, comparisons, swaps);
    steps.push({
      type: 'highlight',
      indices: [],
      array: [...array],
      metadata: { comparisons, swaps, currentPhase: `shuffle-attempt-${attempts}` }
    });
    sorted = isSortedWithSteps(array);
  }

  steps.push({
    type: sorted ? 'set-sorted' : 'highlight',
    indices: sorted ? array.map((_, i) => i) : [],
    array: [...array],
    metadata: {
      comparisons,
      swaps,
      executionTime: performance.now() - startTime,
      stopReason: sorted ? undefined : `Bogo Sort stopped after ${attempts} shuffles. The array is still unsorted.`,
    },
  });

  return steps;
};

export const bogoSortAlgorithm = createSortingAlgorithm(
  bogoSortInfo.name,
  bogoSortInfo.description,
  bogoSortInfo.complexity,
  bogoSortFunction
);
