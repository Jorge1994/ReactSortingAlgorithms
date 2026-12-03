import type { SortStep } from '../../types';
import { createSortingAlgorithm, type StepRecorder } from './templateAlgorithm';
import { radixSortInfo } from '../info/radixSortInfo';

interface RadixSortStep extends SortStep {
  countArray?: number[];
  auxiliaryArray?: number[];
  currentDigit?: number;
  digitPosition?: number;
  currentValue?: number;
  countIndex?: number;
}

/**
 * Radix Sort implementation that generates visualization steps
 * Pure algorithm logic separated from theoretical information
 */
const radixSortFunction = (array: number[], steps: StepRecorder<RadixSortStep>): void => {
  if (array.some(value => !Number.isSafeInteger(value) || value < 0)) {
    steps.push({
      type: 'highlight',
      indices: [],
      array: [...array],
      metadata: { comparisons: 0, swaps: 0, stopReason: 'Radix Sort requires non-negative safe integers.' },
    });
    return;
  }
  const startTime = performance.now();
  const workingArray = [...array];
  let comparisons = 0;

  // Find the maximum number to determine number of digits
  const maxNum = workingArray.reduce((max, value) => Math.max(max, value), 0);
  const maxDigits = String(maxNum).length;

  // Initial step
  steps.push({
    type: 'highlight',
    indices: [],
    array: [...workingArray],
    countArray: [],
    auxiliaryArray: [],
    metadata: {
      comparisons: 0,
      swaps: 0,
      currentPhase: `The largest value is ${maxNum} (${maxDigits} ${maxDigits === 1 ? 'digit' : 'digits'}). Use one pass per digit, starting with the units.`
    }
  });

  for (let digitPos = 0; digitPos < maxDigits; digitPos++) {
    const divisor = Math.pow(10, digitPos);
    const digitName = digitPos === 0 ? 'units' : digitPos === 1 ? 'tens' : digitPos === 2 ? 'hundreds' : `10^${digitPos}`;
    
    // Phase start
    steps.push({
      type: 'highlight',
      indices: Array.from({ length: workingArray.length }, (_, i) => i),
      array: [...workingArray],
      countArray: Array(10).fill(0),
      auxiliaryArray: Array(workingArray.length).fill(undefined),
      digitPosition: digitPos,
      metadata: {
        comparisons,
        swaps: 0,
        distributionPhase: 'count',
        currentPhase: `Pass ${digitPos + 1} of ${maxDigits}. Count the ${digitName} digit of each value. A missing digit counts as 0.`
      }
    });

    // Phase 1: Count occurrences of each digit
    const countArray = Array(10).fill(0);
    
    for (let i = 0; i < workingArray.length; i++) {
      const digit = Math.floor(workingArray[i] / divisor) % 10;
      countArray[digit]++;
      
      steps.push({
        type: 'compare',
        indices: [i],
        array: [...workingArray],
        countArray: [...countArray],
        auxiliaryArray: Array(workingArray.length).fill(undefined),
        currentValue: workingArray[i],
        currentDigit: digit,
        countIndex: digit,
        digitPosition: digitPos,
        metadata: {
          comparisons: ++comparisons,
          swaps: 0,
          distributionPhase: 'count',
          currentPhase: `${workingArray[i]} has ${digit} in the ${digitName} place. The count for digit ${digit} goes up to ${countArray[digit]}.`
        }
      });
    }

    // Phase 2: Transform count array to cumulative positions
    steps.push({
      type: 'highlight',
      indices: [],
      array: [...workingArray],
      countArray: [...countArray],
      auxiliaryArray: Array(workingArray.length).fill(undefined),
      digitPosition: digitPos,
      metadata: {
        comparisons,
        swaps: 0,
        distributionPhase: 'prefix',
        currentPhase: 'Add the counts from left to right. Each running total tells us where that digit group ends in the auxiliary array.'
      }
    });

    for (let i = 1; i < 10; i++) {
      countArray[i] += countArray[i - 1];
      
      steps.push({
        type: 'highlight',
        indices: [],
        array: [...workingArray],
        countArray: [...countArray],
        auxiliaryArray: Array(workingArray.length).fill(undefined),
        countIndex: i,
        digitPosition: digitPos,
        metadata: {
          comparisons,
          swaps: 0,
          distributionPhase: 'prefix',
          currentPhase: `The running total for digit ${i} is ${countArray[i]}. That is how many values have a current digit of ${i} or less.`
        }
      });
    }

    // Phase 3: Place elements in auxiliary array (right to left for stability)
    const auxiliaryArray = Array(workingArray.length).fill(undefined);
    
    for (let i = workingArray.length - 1; i >= 0; i--) {
      const digit = Math.floor(workingArray[i] / divisor) % 10;
      const position = countArray[digit] - 1;
      
      auxiliaryArray[position] = workingArray[i];
      countArray[digit]--;
      
      steps.push({
        type: 'swap',
        indices: [i, position],
        array: [...workingArray],
        countArray: [...countArray],
        auxiliaryArray: [...auxiliaryArray],
        currentValue: workingArray[i],
        currentDigit: digit,
        countIndex: digit,
        digitPosition: digitPos,
        metadata: {
          comparisons,
          swaps: 0,
          distributionPhase: 'place',
          currentPhase: `Put ${workingArray[i]} in auxiliary index ${position} and lower the counter for digit ${digit}. Placing values from right to left keeps ties in order.`
        }
      });
    }

    // Phase 4: Transfer auxiliary array back to main array
    steps.push({
      type: 'highlight',
      indices: [],
      array: [...workingArray],
      countArray: Array(10).fill(0), // Keep count array visible but reset
      auxiliaryArray: [...auxiliaryArray],
      digitPosition: digitPos,
      metadata: {
        comparisons,
        swaps: 0,
        distributionPhase: 'copy',
        currentPhase: 'Copy the auxiliary array back in its current order. This becomes the input for the next digit pass, if one remains.'
      }
    });

    const remainingAuxiliary = [...auxiliaryArray];
    for (let i = 0; i < workingArray.length; i++) {
      workingArray[i] = auxiliaryArray[i];
      remainingAuxiliary[i] = undefined;
      
      steps.push({
        type: 'swap',
        indices: [i],
        array: [...workingArray],
        countArray: Array(10).fill(0), // Keep count array visible but reset
        auxiliaryArray: [...remainingAuxiliary],
        digitPosition: digitPos,
        metadata: {
          comparisons,
          swaps: 0,
          distributionPhase: 'copy',
          currentPhase: `Copy ${workingArray[i]} from auxiliary index ${i} to the same index in the main array.`
        }
      });
    }

    // End of pass
    steps.push({
      type: 'highlight',
      indices: Array.from({ length: workingArray.length }, (_, i) => i),
      array: [...workingArray],
      countArray: Array(10).fill(0), // Keep count array visible but reset
      auxiliaryArray: Array(workingArray.length).fill(undefined),
      digitPosition: digitPos,
      metadata: {
        comparisons,
        swaps: 0,
        distributionPhase: 'pass-complete',
        currentPhase: `The ${digitName} pass is complete. Values are now ordered by their ${digitPos === 0 ? 'units digit' : `last ${digitPos + 1} digits`}.`
      }
    });
  }

  // Final step - mark all as sorted
  for (let i = 0; i < workingArray.length; i++) {
    const endTime = performance.now();
    const executionTime = endTime - startTime;
    
    steps.push({
      type: 'set-sorted',
      indices: [i],
      array: [...workingArray],
      countArray: Array(10).fill(0), // Keep count array visible but reset
      auxiliaryArray: Array(workingArray.length).fill(undefined),
      metadata: {
        comparisons,
        swaps: 0,
        currentPhase: 'Every digit pass is complete. The main array contains the sorted result.',
        executionTime: i === workingArray.length - 1 ? executionTime : undefined
      }
    });
  }
};

/**
 * Export the complete Radix Sort algorithm with separated concerns:
 * - Algorithm logic (this file)
 * - Theoretical information (radixSortInfo.ts)
 */
export const radixSort = createSortingAlgorithm(
  radixSortInfo.name,
  radixSortInfo.description,
  radixSortInfo.complexity,
  radixSortFunction
);
