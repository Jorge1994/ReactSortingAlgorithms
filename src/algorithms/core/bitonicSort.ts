import { createSortingAlgorithm, type StepRecorder } from './templateAlgorithm';
import { bitonicArraySizes } from '../visualizationOptions';
import { bitonicSortInfo } from '../info/bitonicSortInfo';

const bitonicSortFunction = (arr: number[], steps: StepRecorder): void => {
  const n = arr.length;

  if (!bitonicArraySizes.some(size => size === n)) {
    // Return a single informative step if the size is invalid for Bitonic Sort
    steps.push({
      type: 'highlight',
      indices: [],
      array: [...arr],
      metadata: {
        comparisons: 0,
        swaps: 0,
        stopReason: `Bitonic Sort accepts sizes ${bitonicArraySizes.join(', ')} in the visualizer. Received ${n}.`
      }
    });
    return;
  }

  const array = [...arr];
  let comparisons = 0;
  let swaps = 0;

  // Implementation adapted from the provided JS routine but producing visualization steps
  for (let k = 2; k <= n; k *= 2) {
    for (let j = Math.floor(k / 2); j > 0; j = Math.floor(j / 2)) {
      for (let i = 0; i < n; i++) {
        const l = i ^ j;
        if (l > i) {
          // Compare step
          steps.push({
            type: 'compare',
            indices: [i, l],
            array: [...array],
            metadata: { comparisons: ++comparisons, swaps, currentPhase: `Comparing indices ${i} and ${l}` }
          });

          const cond1 = ((i & k) === 0) && (array[i] > array[l]);
          const cond2 = ((i & k) !== 0) && (array[i] < array[l]);

          if (cond1 || cond2) {
            // Perform swap and emit swap step
            const temp = array[i];
            array[i] = array[l];
            array[l] = temp;
            swaps++;

            steps.push({
              type: 'swap',
              indices: [i, l],
              array: [...array],
              metadata: { comparisons, swaps, currentPhase: `Swapped indices ${i} and ${l}` }
            });
          }
        }
      }
    }
  }

  // Mark all elements as sorted at the end
  for (let idx = 0; idx < n; idx++) {
    steps.push({
      type: 'set-sorted',
      indices: [idx],
      array: [...array],
      metadata: { comparisons, swaps, currentPhase: `Element ${idx} in final position` }
    });
  }
};

export const bitonicSort = createSortingAlgorithm(
  bitonicSortInfo.name,
  bitonicSortInfo.description,
  bitonicSortInfo.complexity,
  bitonicSortFunction
);
