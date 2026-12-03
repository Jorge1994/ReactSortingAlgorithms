import type { SortStep, SortStepDetails } from '../types';

const checkpointInterval = 32;

type ArrayChange = { snapshot: number[] } | { changes: number[] } | undefined;

export function compactSortingSteps(frames: SortStep[] | ((emit: (frame: SortStep) => void) => void)) {
  const history: ArrayChange[] = [];
  const steps: SortStepDetails[] = [];
  let previous: number[] = [];

  function addFrame({ array, ...step }: SortStep) {
    let entry: ArrayChange;
    if (history.length % checkpointInterval === 0 || array.length !== previous.length) {
      entry = { snapshot: array };
    } else {
      let changes: number[] | undefined;
      for (let position = 0; position < array.length; position++) {
        if (!Object.is(array[position], previous[position])) {
          (changes ??= []).push(position, array[position]);
        }
      }
      if (changes) {
        entry = changes.length >= array.length ? { snapshot: array } : { changes };
      }
    }
    history.push(entry);
    previous = array;
    steps.push(step);
  }

  if (Array.isArray(frames)) frames.forEach(addFrame);
  else frames(addFrame);
  previous = [];

  function readArray(stepIndex: number) {
    if (stepIndex < 0 || stepIndex >= history.length) return undefined;
    let checkpointIndex = stepIndex;
    while (checkpointIndex >= 0) {
      const checkpoint = history[checkpointIndex];
      if (checkpoint && 'snapshot' in checkpoint) {
        const array = [...checkpoint.snapshot];
        for (let index = checkpointIndex + 1; index <= stepIndex; index++) {
          const entry = history[index];
          if (entry && 'changes' in entry) {
            for (let i = 0; i < entry.changes.length; i += 2) {
              array[entry.changes[i]] = entry.changes[i + 1];
            }
          }
        }
        return array;
      }
      checkpointIndex--;
    }
    return undefined;
  }

  return { steps, readArray };
}
