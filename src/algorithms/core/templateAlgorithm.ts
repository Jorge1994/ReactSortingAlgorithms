import type { SortingAlgorithm, AlgorithmComplexity, SortStep } from '../../types';

export interface StepRecorder<T extends SortStep = SortStep> {
  push(step: T): void;
  readonly last: T | undefined;
}

export function createSortingAlgorithm<T extends SortStep>(
  name: string,
  description: string,
  complexity: AlgorithmComplexity,
  sortFunction: (array: number[], steps: StepRecorder<T>) => void
): SortingAlgorithm {
  function record(array: number[], emit: (step: SortStep) => void) {
    if (array.length === 0) return;

    // Keep the last frame available until its final timing metrics are set.
    let last: T | undefined;
    sortFunction(array, {
      get last() { return last; },
      push(step) {
        if (last) emit(last);
        last = step;
      }
    });
    if (last) emit(last);
  }

  return {
    name,
    description,
    complexity,
    record,
    execute(array) {
      const steps: SortStep[] = [];
      record(array, step => steps.push(step));
      return steps;
    }
  };
}
