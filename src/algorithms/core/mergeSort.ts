import { createSortingAlgorithm, type StepRecorder } from './templateAlgorithm';
import { mergeSortInfo } from '../info/mergeSortInfo';

/**
 * Merge Sort implementation with careful visualization steps
 * Pure algorithm logic separated from theoretical information
 */

function mergeSortSteps(array: number[], steps: StepRecorder): void {
  const workingArray = [...array];
  let comparisons = 0;
  let writes = 0;

  // Add initial state
  steps.push({
    type: 'highlight',
    indices: [],
    array: [...workingArray],
    metadata: {
      comparisons,
      swaps: 0,
      writes,
      currentPhase: 'Initial array - starting divide and conquer approach'
    }
  });

  function mergeSort(arr: number[], left: number, right: number): void {
    if (left >= right) return;

    const mid = Math.floor(left + (right - left) / 2);

    // Show division phase
    steps.push({
      type: 'highlight',
      indices: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps: 0,
        writes,
        currentPhase: `Dividing: Splitting array from index ${left} to ${right} at position ${mid}`
      }
    });

    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);
    merge(arr, left, mid, right);
  }

  function merge(arr: number[], left: number, mid: number, right: number): void {
    const n1 = mid - left + 1;
    const n2 = right - mid;

    // Create temp arrays
    const L = new Array(n1);
    const R = new Array(n2);

    // Copy data to temp arrays
    for (let i = 0; i < n1; i++) {
      L[i] = arr[left + i];
    }
    for (let j = 0; j < n2; j++) {
      R[j] = arr[mid + 1 + j];
    }

    // Show the arrays being merged (before state)
    steps.push({
      type: 'highlight',
      indices: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps: 0,
        writes,
        currentPhase: `About to merge: Left [${L.join(', ')}] with Right [${R.join(', ')}]`
      }
    });

    // Clear the merge area first (create empty spaces)
    for (let pos = left; pos <= right; pos++) {
      workingArray[pos] = -1; // Use -1 as placeholder for empty space
    }

    steps.push({
      type: 'clear-for-merge',
      indices: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps: 0,
        writes,
        currentPhase: `Cleared merge area - preparing to place elements one by one`
      }
    });

    // Now merge with gradual placement
    let i = 0, j = 0, k = left;
    
    while (i < n1 && j < n2) {
      comparisons++;
      
      let selectedValue: number;
      let fromArray: string;
      
      if (L[i] <= R[j]) {
        selectedValue = L[i];
        fromArray = 'left';
        i++;
      } else {
        selectedValue = R[j];
        fromArray = 'right';

        j++;
      }

      // Place the selected element
      workingArray[k] = selectedValue;
      writes++;
      
      steps.push({
        type: 'move',
        indices: [k],
        array: [...workingArray],
        metadata: {
          comparisons,
          swaps: 0,
          writes,
          currentPhase: `Placing ${selectedValue} from ${fromArray} array at position ${k}`,
          fromValue: selectedValue,
          toPosition: k
        }
      });

      k++;
    }

    // Place remaining elements from left array
    while (i < n1) {
      workingArray[k] = L[i];
      writes++;
      
      steps.push({
        type: 'move',
        indices: [k],
        array: [...workingArray],
        metadata: {
          comparisons,
          swaps: 0,
          writes,
          currentPhase: `Placing remaining ${L[i]} from left array at position ${k}`,
          fromValue: L[i],
          toPosition: k
        }
      });
      
      i++;
      k++;
    }

    // Place remaining elements from right array
    while (j < n2) {
      workingArray[k] = R[j];
      writes++;
      
      steps.push({
        type: 'move',
        indices: [k],
        array: [...workingArray],
        metadata: {
          comparisons,
          swaps: 0,
          writes,
          currentPhase: `Placing remaining ${R[j]} from right array at position ${k}`,
          fromValue: R[j],
          toPosition: k
        }
      });
      
      j++;
      k++;
    }

    // Update the original array
    for (let pos = left; pos <= right; pos++) {
      arr[pos] = workingArray[pos];
    }

    // Show the completed merge result
    steps.push({
      type: 'temp-sorted',
      indices: Array.from({ length: right - left + 1 }, (_, i) => left + i),
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps: 0,
        writes,
        currentPhase: `Merge complete for range [${left}-${right}]: section is now sorted`
      }
    });
  }

  // Start the merge sort process
  mergeSort(workingArray, 0, array.length - 1);

  // Final step - mark entire array as sorted
  steps.push({
    type: 'set-sorted',
    indices: Array.from({ length: array.length }, (_, i) => i),
    array: [...workingArray],
    metadata: {
      comparisons,
      swaps: 0,
      writes,
      currentPhase: 'Merge Sort complete - entire array is sorted'
    }
  });
}

export const mergeSort = createSortingAlgorithm(
  mergeSortInfo.name,
  mergeSortInfo.description,
  mergeSortInfo.complexity,
  mergeSortSteps
);