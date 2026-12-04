import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types/algorithmInfo';

export const stoogeSortInfo: AlgorithmInfo = {
  name: algorithmNames['stooge-sort'],
  description: "**Stooge Sort** compares the ends of a segment, swaps them if needed, then recursively sorts its first two thirds, last two thirds, and first two thirds again. The overlapping calls give a running time of Θ(n^log₁.₅(3)), with exponent approximately 2.7095.",
  complexity: {
    time: { best: 'Θ(n^log₁.₅(3))', average: 'Θ(n^log₁.₅(3))', worst: 'Θ(n^log₁.₅(3))' },
    space: { best: 'Θ(log n)', average: 'Θ(log n)', worst: 'Θ(log n)' },
    justifications: {
      timeComplexity: {
        best: 'The recurrence relation T(n) = 3T(2n/3) + O(1) applies in all cases. Using the Master Theorem with a=3, b=3/2, and f(n)=O(1), we get T(n) = Θ(n^log₁.₅(3)), with exponent approximately 2.7095.',
        average: 'The recursive structure creates the same number of function calls regardless of input order, maintaining the Θ(n^log₁.₅(3)) complexity derived from the recurrence relation.',
        worst: 'Even in worst case, the algorithm follows the same recursive pattern: sort first 2/3, sort last 2/3, sort first 2/3 again, resulting in the same Θ(n^log₁.₅(3)) complexity.'
      },
      spaceComplexity: {
        best: 'The recursion depth follows log₃/₂(n) = O(log n) due to the 2/3 reduction factor, requiring logarithmic space for the call stack.',
        average: 'Maintains O(log n) space complexity for recursion stack regardless of input characteristics.',
        worst: 'Space complexity remains O(log n) as the maximum recursion depth is determined by the 2/3 division pattern, not input data distribution.'
      }
    }
  },
  stable: false,
  inPlace: true,
  online: false,
  advantages: ['Very simple to describe and implement', 'Good for demonstrating recursion and poor algorithm design'],
  disadvantages: ['Extremely inefficient', 'Not suitable for practical use'],
  useCases: ['Educational demonstration of recursion and algorithm analysis'],
  keyCharacteristics: ['Recursive', 'Divide into overlapping sections (2/3)', 'Poor time complexity ~ Θ(n^log₁.₅(3))'],
  phases: [
    "Order the endpoints: For the current portion, swap the first and last values if the first is greater. Stop here when the portion has at most two elements.",
    "Sort two overlapping portions: Recursively sort the first two thirds, then the last two thirds. Round each portion's length up. For five elements, this means sorting the first four, then the last four.",
    "Sort the first portion again: Recursively sort the first two thirds once more. This repairs any disorder introduced into the shared positions during the second call.",
  ]
};
