import { createSortingAlgorithm, type StepRecorder } from './templateAlgorithm';
import { countingSortInfo } from '../info/countingSortInfo';

const maxCountRange = 256;

function countingSortSteps(array: number[], steps: StepRecorder): void {
  let min = Infinity;
  let max = -Infinity;
  let validInput = true;
  for (const value of array) {
    if (!Number.isSafeInteger(value)) {
      validInput = false;
      break;
    }
    min = Math.min(min, value);
    max = Math.max(max, value);
  }
  const range = max - min + 1;
  if (!validInput || range > maxCountRange) {
    steps.push({
      type: 'highlight',
      indices: [],
      array: [...array],
      metadata: {
        comparisons: 0,
        swaps: 0,
        stopReason: validInput
          ? `The Counting Sort visualization supports an input range of at most ${maxCountRange} consecutive integers.`
          : 'Counting Sort requires safe integers.'
      }
    });
    return;
  }

  const originalArray = [...array]; // Keep original unchanged
  const comparisons = 0;
  const swaps = 0;
  
  // Initialize count array
  const countArray = new Array(range).fill(0);
  const outputArray = new Array(array.length);

  // Phase 1: Count occurrences of each element
  steps.push({
    type: 'counting-phase',
    indices: [],
    array: [...originalArray], // Keep original unchanged
    metadata: {
      comparisons,
      swaps,
      distributionPhase: 'count',
      currentPhase: `Start a counter at zero for each possible value from ${min} to ${max}.`,
      countArray: [...countArray],
      outputArray: [...outputArray]
    }
  });

  // Count each element
  for (let i = 0; i < array.length; i++) {
    const value = array[i];
    const countIndex = value - min;
    countArray[countIndex]++;
    
    steps.push({
      type: 'count-increment',
      indices: [i],
      array: [...originalArray], // Keep original unchanged
      metadata: {
        comparisons,
        swaps,
        distributionPhase: 'count',
        currentPhase: `Read ${value} at input index ${i}. Its count goes up to ${countArray[countIndex]}.`,
        countArray: [...countArray],
        outputArray: [...outputArray],
        currentValue: value,
        countIndex
      }
    });
  }

  // Phase 2: Transform count array to cumulative sum
  steps.push({
    type: 'counting-phase',
    indices: [],
    array: [...originalArray], // Keep original unchanged
    metadata: {
      comparisons,
      swaps,
      distributionPhase: 'prefix',
      currentPhase: 'Add the counts from left to right. Each running total tells us how many values are at or below that key.',
      countArray: [...countArray],
      outputArray: [...outputArray]
    }
  });

  for (let i = 1; i < countArray.length; i++) {
    const previousValue = countArray[i];
    const previousCumulative = countArray[i - 1];
    countArray[i] += countArray[i - 1];
    
    steps.push({
      type: 'count-prefix',
      indices: [],
      array: [...originalArray], // Keep original unchanged
      metadata: {
        comparisons,
        swaps,
        distributionPhase: 'prefix',
        currentPhase: `Add ${previousValue} to the previous total of ${previousCumulative}. The number of values at or below ${i + min} is ${countArray[i]}.`,
        countArray: [...countArray],
        outputArray: [...outputArray],
        countIndex: i
      }
    });
  }

  // Phase 3: Build output array
  steps.push({
    type: 'counting-phase',
    indices: [],
    array: [...originalArray], // Keep original unchanged
    metadata: {
      comparisons,
      swaps,
      distributionPhase: 'place',
      currentPhase: 'Read the input from right to left. Use each counter minus one as the next output index for that value.',
      countArray: [...countArray],
      outputArray: [...outputArray]
    }
  });

  // Process from right to left to maintain stability
  for (let i = array.length - 1; i >= 0; i--) {
    const value = array[i];
    const countIndex = value - min;
    const outputIndex = countArray[countIndex] - 1;
    
    outputArray[outputIndex] = value;
    countArray[countIndex]--;
    
    steps.push({
      type: 'count-placement',
      indices: [i],
      array: [...originalArray], // Keep original unchanged
      metadata: {
        comparisons,
        swaps,
        distributionPhase: 'place',
        currentPhase: `Write ${value} at output index ${outputIndex}. Lower its counter so the next copy of ${value} goes one slot earlier.`,
        toPosition: outputIndex,
        countArray: [...countArray],
        outputArray: [...outputArray],
        currentValue: value,
        countIndex
      }
    });
  }

  // Final step: Algorithm complete - original stays unchanged, result is in output
  steps.push({
    type: 'set-sorted',
    indices: Array.from({ length: array.length }, (_, i) => i),
    array: [...originalArray], // Keep original unchanged - result is in output array
    metadata: {
      comparisons,
      swaps,
      currentPhase: 'The output array contains the sorted values. The input array stays in its original order.',
      countArray: [...countArray],
      outputArray: [...outputArray]
    }
  });
}

export const countingSort = createSortingAlgorithm(
  countingSortInfo.name,
  countingSortInfo.description,
  countingSortInfo.complexity,
  countingSortSteps
);
