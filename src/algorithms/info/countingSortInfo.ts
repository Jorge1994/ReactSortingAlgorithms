import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types';

export const countingSortInfo: AlgorithmInfo = {
  name: algorithmNames['counting-sort'],
  description: '**Counting Sort** is a non-comparison based sorting algorithm that achieves linear time complexity by leveraging the constraint that input elements are integers within a specific range. Instead of comparing elements, it counts the frequency of each distinct element and uses this information to determine each element\'s position in the sorted output. The algorithm creates a frequency array where each index represents a possible input value and stores the count of occurrences. It then transforms this count array into a cumulative sum array, which directly provides the sorted positions. This approach makes **Counting Sort** extremely efficient for sorting integers with a limited range, but impractical when the range is significantly larger than the number of elements.',
  complexity: {
    time: { 
      best: 'O(n + k)', 
      average: 'O(n + k)', 
      worst: 'O(n + k)' 
    },
    space: {
      best: 'O(n + k)',
      average: 'O(n + k)',
      worst: 'O(n + k)'
    },
    justifications: {
      timeComplexity: {
        best: "Takes O(n + k): count n elements and process k possible values. Counting determines the order without comparing pairs of keys; finding the minimum and maximum is a separate scan.",
        average: "Consistently O(n + k) as the algorithm always performs the same operations: counting n elements, computing cumulative sums for k values, and placing n elements in output.",
        worst: "Still O(n + k) even with large ranges because the algorithm's performance depends only on input size n and range k, not on the arrangement of elements."
      },
      spaceComplexity: {
        best: "Requires O(k) additional space for the count array where k is the range of input values (max - min + 1), plus O(n) for the output array.",
        average: "The stable version uses a count array of length k and an output array of length n for any input order.",
        worst: "Both the count array and the output array are allocated, giving O(n + k) space."
      }
    }
  },
  stable: true,
  inPlace: false,
  online: false,
  advantages: [
    "Linear time complexity O(n + k) when k is not significantly larger than n",
    "Stable sorting algorithm - maintains relative order of equal elements",
    "Not comparison-based - doesn't rely on element comparisons",
    "Predictable performance - always takes the same time regardless of input order",
    "Simple to understand and implement for integer sorting"
  ],
  disadvantages: [
    "Only works with integers or objects that can be mapped to integers",
    "Requires knowledge of the range of input values",
    "Space complexity can be prohibitive when k (range) is much larger than n",
    "Not suitable for general-purpose sorting of arbitrary data types",
    "Memory usage increases linearly with the range of values"
  ],
  useCases: [
    "Sorting integers when the range of values is known and reasonable",
    "Sorting objects by integer keys (age, scores, ratings)",
    "When stability is required and range is manageable",
    "Preprocessing step for radix sort",
    "Counting frequencies of elements in an array"
  ],
  keyCharacteristics: [
    "Non-comparison based sorting algorithm",
    "Stable sorting method",
    "Linear time complexity when range is reasonable",
    "Requires additional space for the output and the full range of values",
    "Works by counting occurrences and calculating positions"
  ],
  phases: [
    "Set up the counters: Find the minimum and maximum integer keys. Allocate one counter per possible key. A key x uses index x − min, so negative keys work too.",
    "Count the occurrences: Scan the input and increment the counter for each key. Then add each counter to the running total. The new count for a key tells you how many elements have keys less than or equal to it.",
    "Fill a separate output array: Read the input from right to left. Place each item at index count[key − min] − 1 and decrement that counter so the next item with the same key goes one position earlier.",
    "Preserve the order of ties: When two items share a key, the one seen later in the input fills the later output position first. Equal keys therefore keep their original order.",
  ]
};
