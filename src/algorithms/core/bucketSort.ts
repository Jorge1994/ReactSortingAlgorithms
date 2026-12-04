import { createSortingAlgorithm, type StepRecorder } from './templateAlgorithm';
import { bucketSortInfo } from '../info/bucketSortInfo';

/**
 * Bucket Sort implementation that generates visualization steps
 * Pure algorithm logic separated from theoretical information
 */
function calculateOptimalBuckets(arraySize: number): number {
  if (arraySize <= 10) {
    return Math.max(2, Math.floor(arraySize / 2)); // Min 2, max 5 buckets
  } else if (arraySize <= 25) {
    return Math.floor(arraySize / 3); // ~3-8 buckets
  } else if (arraySize <= 50) {
    return Math.floor(Math.sqrt(arraySize)); // ~5-7 buckets
  } else {
    return Math.min(10, Math.floor(Math.sqrt(arraySize))); // Max 10 buckets
  }
}

function bucketSortSteps(array: number[], steps: StepRecorder): void {
  const workingArray = [...array];
  let comparisons = 0;
  let swaps = 0;

  if (array.length <= 1) {
    steps.push({
      type: 'set-sorted', indices: [0], array: workingArray,
      metadata: { comparisons, swaps, currentPhase: 'A single value is already sorted.' },
    });
    return;
  }

  // Calculate number of buckets
  const numBuckets = calculateOptimalBuckets(array.length);
  
  // Find min and max values for bucket range calculation
  const minValue = Math.min(...array);
  const maxValue = Math.max(...array);
  const range = maxValue - minValue;
  
  // Initialize buckets
  const buckets: number[][] = Array.from({ length: numBuckets }, () => []);
  
  // Initial state
  steps.push({
    type: 'bucket-operation',
    indices: [],
    array: [...workingArray],
    metadata: {
      comparisons,
      swaps,
      currentPhase: `Create ${numBuckets} buckets for values from ${minValue} to ${maxValue}.`,
      buckets: buckets.map(bucket => [...bucket]),
      operationType: 'distribute'
    }
  });

  // Phase 1: Distribution - distribute elements into buckets
  for (let i = 0; i < array.length; i++) {
    const value = array[i];
    
    // Calculate bucket index
    let bucketIndex;
    if (range === 0) {
      bucketIndex = 0; // All elements are the same
    } else {
      bucketIndex = Math.floor(((value - minValue) / range) * (numBuckets - 1));
      bucketIndex = Math.min(bucketIndex, numBuckets - 1); // Ensure max value goes to last bucket
    }
    
    // Highlight element being distributed
    steps.push({
      type: 'highlight',
      indices: [i],
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps,
        currentPhase: `Read ${value} at input index ${i}. It belongs in bucket ${bucketIndex}.`,
        buckets: buckets.map(bucket => [...bucket]),
        bucketIndex,
        elementValue: value,
        operationType: 'distribute'
      }
    });
    
    // Add element to bucket
    buckets[bucketIndex].push(value);
    
    // Show element moved to bucket
    steps.push({
      type: 'bucket-operation',
      indices: [i],
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps,
        currentPhase: `Add ${value} to bucket ${bucketIndex}.`,
        buckets: buckets.map(bucket => [...bucket]),
        bucketIndex,
        elementValue: value,
        operationType: 'distribute'
      }
    });
  }

  // Phase 2: Internal sorting - sort each bucket using insertion sort
  for (let bucketIdx = 0; bucketIdx < buckets.length; bucketIdx++) {
    if (buckets[bucketIdx].length <= 1) {
      // Single element or empty buckets are already sorted
      if (buckets[bucketIdx].length === 1) {
        steps.push({
          type: 'bucket-operation',
          indices: [],
          array: [...workingArray],
          metadata: {
            comparisons,
            swaps,
            currentPhase: `Bucket ${bucketIdx} has one value, so it is already sorted.`,
            buckets: buckets.map(bucket => [...bucket]),
            bucketIndex: bucketIdx,
            operationType: 'bucket-sorted'
          }
        });
      }
      continue;
    }
    
    const bucket = buckets[bucketIdx];
    
    steps.push({
      type: 'bucket-operation',
      indices: [],
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps,
        currentPhase: `Use Insertion Sort to put the ${bucket.length} values in bucket ${bucketIdx} in order.`,
        buckets: buckets.map(bucket => [...bucket]),
        bucketIndex: bucketIdx,
        operationType: 'sort-internal'
      }
    });
    
    // Perform insertion sort on this bucket with detailed steps
    for (let i = 1; i < bucket.length; i++) {
      const key = bucket[i];
      let j = i - 1;
      
      // Show element being selected for insertion
      steps.push({
        type: 'bucket-operation',
        indices: [i],
        array: [...workingArray],
        metadata: {
          comparisons,
          swaps,
          currentPhase: `Hold ${key} while finding its place in bucket ${bucketIdx}.`,
          buckets: buckets.map(bucket => [...bucket]),
          bucketIndex: bucketIdx,
          elementValue: key,
          operationType: 'sort-internal'
        }
      });
      
      while (j >= 0 && bucket[j] > key) {
        bucket[j + 1] = bucket[j];
        comparisons++;
        swaps++;
        
        steps.push({
          type: 'bucket-operation',
          indices: [j, j + 1],
          array: [...workingArray],
          metadata: {
            comparisons,
            swaps,
            currentPhase: `Shift ${bucket[j + 1]} one slot right to make room for ${key}.`,
            buckets: buckets.map(bucket => [...bucket]),
            bucketIndex: bucketIdx,
            operationType: 'sort-internal'
          }
        });
        
        j--;
      }
      bucket[j + 1] = key;
      
      steps.push({
        type: 'bucket-operation',
        indices: [j + 1],
        array: [...workingArray],
        metadata: {
          comparisons,
          swaps,
          currentPhase: `Insert ${key} at index ${j + 1} in bucket ${bucketIdx}.`,
          buckets: buckets.map(bucket => [...bucket]),
          bucketIndex: bucketIdx,
          elementValue: key,
          operationType: 'sort-internal'
        }
      });
    }
    
    // Add step to indicate this bucket is now sorted
    steps.push({
      type: 'bucket-operation',
      indices: [],
      array: [...workingArray],
      metadata: {
        comparisons,
        swaps,
        currentPhase: `All values in bucket ${bucketIdx} are in order.`,
        buckets: buckets.map(bucket => [...bucket]),
        bucketIndex: bucketIdx,
        operationType: 'bucket-sorted'
      }
    });
  }

  // Phase 3: Concatenation - combine sorted buckets back into array
  let resultIndex = 0;
  
  steps.push({
    type: 'bucket-operation',
    indices: [],
    array: [...workingArray],
    metadata: {
      comparisons,
      swaps,
      currentPhase: 'Read the sorted buckets from lowest to highest. Append each value to the output.',
      buckets: buckets.map(bucket => [...bucket]),
      operationType: 'concatenate'
    }
  });

  for (let bucketIdx = 0; bucketIdx < buckets.length; bucketIdx++) {
    for (let elemIdx = 0; elemIdx < buckets[bucketIdx].length; elemIdx++) {
      const value = buckets[bucketIdx][elemIdx];
      
      // Show element moving from bucket to final position
      steps.push({
        type: 'bucket-operation',
        indices: [resultIndex],
        array: [...workingArray],
        metadata: {
          comparisons,
          swaps,
          currentPhase: `Take ${value} from bucket ${bucketIdx}. It goes at output index ${resultIndex}.`,
          buckets: buckets.map(bucket => [...bucket]),
          bucketIndex: bucketIdx,
          elementValue: value,
          operationType: 'concatenate'
        }
      });
      
      workingArray[resultIndex] = value;
      
      steps.push({
        type: 'set-sorted',
        indices: [resultIndex],
        array: [...workingArray],
        metadata: {
          comparisons,
          swaps,
          currentPhase: `Write ${value} at output index ${resultIndex}.`,
          buckets: buckets.map(bucket => [...bucket]),
          bucketIndex: bucketIdx,
          elementValue: value,
          operationType: 'concatenate'
        }
      });
      
      resultIndex++;
    }
  }

  // Final state - all elements sorted
  steps.push({
    type: 'bucket-operation',
    indices: Array.from({ length: workingArray.length }, (_, i) => i),
    array: [...workingArray],
    metadata: {
      comparisons,
      swaps,
      currentPhase: 'All buckets have been collected. The output array contains the sorted values.',
      buckets: buckets.map(bucket => [...bucket]),
      operationType: 'concatenate'
    }
  });
}

export const bucketSort = createSortingAlgorithm(
  bucketSortInfo.name,
  bucketSortInfo.description,
  bucketSortInfo.complexity,
  bucketSortSteps
);
