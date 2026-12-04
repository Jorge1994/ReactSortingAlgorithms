import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types/algorithmInfo';

/**
 * Theoretical information about Pancake Sort algorithm
 * Separated from implementation to maintain clean architecture
 */
export const pancakeSortInfo: AlgorithmInfo = {
  name: algorithmNames['pancake-sort'],
  description: "**Pancake Sort** is a whimsical sorting algorithm inspired by the problem of sorting a stack of pancakes using only a spatula to flip portions of the stack. The algorithm can only perform 'flip' operations, which reverse the order of elements from the beginning of the array up to a chosen position. To sort the array, **Pancake Sort** repeatedly finds the largest unsorted element, flips the array to bring this element to the front (if it's not already there), then flips again to move it to its correct position at the end of the unsorted portion. While highly inefficient with its quadratic time complexity, **Pancake Sort** serves as an excellent educational tool for understanding algorithmic constraints and creative problem-solving.",
  
  complexity: {
    time: {
      best: "O(n²)",
      average: "O(n²)", 
      worst: "O(n²)"
    },
    space: {
      best: "O(1)",
      average: "O(1)",
      worst: "O(1)"
    },
    justifications: {
      timeComplexity: {
        best: "Even when the array is already sorted, the algorithm must still check each position and may perform flips to verify sorting, requiring O(n²) operations in the worst case analysis.",
        average: "For each of the n elements, the algorithm may need to perform 2 flips: one to bring the maximum element to position 0, and another to place it in its final position. This results in at most 2(n-1) flips, with each flip operation taking O(n) time, giving O(n²) total complexity.",
        worst: "The worst case occurs when elements need maximum rearrangement. The algorithm performs at most 2n-3 flips (proven upper bound), where each flip requires O(n) time to reverse a prefix, resulting in O(n²) time complexity."
      },
      spaceComplexity: {
        best: "The algorithm operates in-place, using only constant extra memory for variables like current position index and temporary storage during flip operations.",
        average: "Consistently uses O(1) space as pancake sort performs all operations within the original array using only index variables.",
        worst: "Space complexity remains O(1) even in worst case as the flip operation reverses array segments in-place without requiring additional storage proportional to input size."
      }
    }
  },

  stable: false,
  inPlace: true,
  online: false,

  advantages: [
    "Interesting educational algorithm demonstrating prefix reversals",
    "In-place and simple to implement",
    "Demonstrates algorithmic constraints and problem-solving creativity"
  ],

  disadvantages: [
    "Quadratic time complexity makes it impractical for large arrays",
    "Not stable - relative order of equal elements may change",
    "Limited to prefix reversal operations only"
  ],

  useCases: [
    "Educational demonstrations of algorithmic constraints",
    "Theoretical computer science problems involving limited operations",
    "Robotics scenarios where only certain movements are allowed"
  ],

  keyCharacteristics: [
    "Uses only prefix flip operations to sort elements",
    "Finds maximum element and moves it to correct position via flips",
    "At most 2n-3 flips needed to sort any array",
    "In-place but not stable sorting algorithm",
    "Demonstrates creative problem-solving within constraints"
  ],

  phases: [
    "Find the largest remaining value: Look for the maximum in the unsorted prefix, the part of the array before the sorted positions at the right.",
    "Bring it to the front if needed: If the maximum is already at the end of the prefix, skip both flips. Otherwise, if it is away from the front, reverse the prefix ending at the maximum to bring it to index 0.",
    "Flip it into place: Reverse the whole unsorted prefix to move the maximum from the front to its final position at the end. Any flip reverses only the selected prefix.",
    "Shorten the unsorted prefix: Exclude the position just finalized and repeat until only one element remains.",
  ]
};
