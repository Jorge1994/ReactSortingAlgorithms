import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types';

export const mergeSortInfo: AlgorithmInfo = {
  name: algorithmNames['merge-sort'],
  description: '**Merge Sort** is a highly efficient, stable divide-and-conquer sorting algorithm that consistently delivers O(n log n) performance regardless of input distribution. The algorithm works by recursively dividing the array into smaller subarrays until each subarray contains only one element, then systematically merging these subarrays back together in sorted order. The key insight is that merging two already-sorted arrays is a linear operation. This predictable performance makes **Merge Sort** ideal for applications requiring guaranteed performance, such as real-time systems, though it requires additional memory proportional to the input size. It serves as the foundation for many hybrid sorting algorithms like **Timsort**.',
  complexity: {
    time: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)'
    },
    space: {
      best: 'O(n)',
      average: 'O(n)',
      worst: 'O(n)'
    },
    justifications: {
      timeComplexity: {
        best: 'The array is always divided into log n levels, and each level requires O(n) operations to merge, regardless of initial order. Even if the array is already sorted, all divisions and merges must still occur.',
        average: 'The divide-and-conquer approach consistently splits the array into halves (creating log n levels), and each level requires exactly n comparisons during the merge phase, resulting in O(n log n) operations.',
        worst: 'Even with completely reverse-sorted input, the algorithm maintains O(n log n) complexity because the division strategy is independent of data order, and merging always requires at most n comparisons per level.'
      },
      spaceComplexity: {
        best: 'Requires O(n) additional space for temporary arrays used during the merge process. Additionally, the recursive call stack contributes O(log n) space, but the dominant factor is the O(n) space for auxiliary arrays.',
        average: 'Consistently requires O(n) auxiliary space regardless of input order, as temporary arrays of the same size are needed for merging.',
        worst: 'Space complexity remains O(n) even in worst case scenarios, as the merge process always requires the same amount of auxiliary space regardless of data distribution.'
      }
    }
  },
  stable: true,
  inPlace: false,
  online: false,
  advantages: [
    'Guaranteed O(n log n) time complexity in all cases',
    'Stable sorting algorithm - maintains relative order of equal elements',
    'Predictable performance regardless of input distribution',
    'Excellent for sorting linked lists with O(1) space complexity',
    'Parallelizable - different segments can be sorted independently',
    'Good cache performance for large datasets when implemented properly'
  ],
  disadvantages: [
    'Requires O(n) additional memory space',
    'Not in-place - cannot sort with constant extra space',
    'Slower than Quick Sort on average for small to medium arrays',
    'Recursive implementation may cause stack overflow for very large arrays',
    'More complex implementation compared to simple algorithms',
    'Overhead of creating temporary arrays can impact performance'
  ],
  useCases: [
    'When guaranteed O(n log n) performance is required',
    'Sorting linked lists efficiently',
    'External sorting of large datasets that do not fit in memory',
    'When stability is required (maintaining order of equal elements)',
    'Parallel and distributed sorting systems',
    'Sorting very large arrays where worst-case performance matters'
  ],
  keyCharacteristics: [
    'Divide-and-conquer strategy',
    'Recursive algorithm structure',
    'Stable sorting method',
    'Not in-place (requires extra memory)',
    'Consistent O(n log n) performance',
    'Bottom-up merge approach available'
  ],
  phases: [
    "Divide the array: Split the array into two halves. Recursively sort each half. A portion of zero or one element is already sorted.",
    "Merge two sorted halves: Compare the first remaining value from each half and take the smaller one. On ties, take the left value first to preserve the original order of equal keys.",
    "Copy the remaining values: Once one half is exhausted, append the rest of the other half. The merged portion is sorted and can be used in the next merge.",
    "Finish with the full array: The final merge combines the two sorted halves of the original array.",
  ]
};
