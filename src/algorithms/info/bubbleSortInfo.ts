import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types/algorithmInfo';

/**
 * Theoretical information about Bubble Sort algorithm
 * Separated from implementation to maintain clean architecture
 */
export const bubbleSortInfo: AlgorithmInfo = {
  name: algorithmNames['bubble-sort'],
  description: "**Bubble Sort** is a simple comparison-based sorting algorithm that repeatedly steps through the array, compares adjacent elements and swaps them if they are in the wrong order. The algorithm gets its name because smaller elements 'bubble' to the beginning of the array, just like air bubbles rising to the surface of water. Despite being one of the most intuitive sorting algorithms to understand and implement, it's also one of the least efficient for large datasets due to its quadratic time complexity. The algorithm is primarily used for educational purposes to introduce sorting concepts.",
  
  complexity: {
    time: {
      best: "O(n)",      // When array is already sorted
      average: "O(n²)",  // Average case
      worst: "O(n²)"     // When array is reverse sorted
    },
    space: {
      best: "O(1)",
      average: "O(1)",
      worst: "O(1)"
    },
    justifications: {
      timeComplexity: {
        best: "When the array is already sorted, the algorithm only needs one pass through the array (n−1 comparisons) to detect that no swaps are needed, allowing early termination.",
        average: "On average, the algorithm performs n passes, each requiring approximately n/2 comparisons and swaps, resulting in n × n/2 ≈ O(n²) operations.",
        worst: "When the array is sorted in reverse order, every element must be moved to its final position through multiple swaps, requiring n(n−1)/2 comparisons and the same number of swaps."
      },
      spaceComplexity: {
        best: "The algorithm only uses a constant amount of extra memory for temporary variables (like swap variables and loop counters), regardless of input size.",
        average: "Consistent O(1) space usage across all cases as no additional data structures are needed.",
        worst: "Even in worst case, space complexity remains O(1) as the algorithm sorts in-place using only temporary variables."
      }
    }
  },

  stable: true,
  adaptive: true,
  inPlace: true,
  online: false,

  advantages: [
    "Simple to implement and understand",
    "In-place sorting (constant extra space)",
    "Stable sorting algorithm",
    "Adaptive - performs better on nearly sorted arrays",
    "Good for educational purposes"
  ],

  disadvantages: [
    "Quadratic time complexity in worst and average cases",
    "Inefficient for large datasets",
    "More swaps compared to other algorithms",
    "Not suitable for production use with large arrays"
  ],

  useCases: [
    "Educational purposes - teaching sorting concepts",
    "Small datasets (less than 50 elements)",
    "When simplicity is more important than efficiency",
    "As a stepping stone to understand more complex algorithms"
  ],

  keyCharacteristics: [
    "Compares adjacent elements",
    "Largest elements 'bubble' to the end",
    "Multiple passes through the array",
    "Early termination when no swaps occur",
    "Each pass places one element in final position"
  ],

  phases: [
    "Compare adjacent values: Scan the unsorted portion from left to right. Swap a pair whenever the left value is greater than the right one.",
    "Fix the rightmost position: After a pass, the largest value in the unsorted portion is at its right end. Leave that position out of the next pass.",
    "Repeat or stop early: Repeat on the shorter portion. If a full pass makes no swaps, the remaining values are already in order.",
  ]
};
