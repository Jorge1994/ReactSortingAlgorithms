import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types/algorithmInfo';

export const combSortInfo: AlgorithmInfo = {
  name: algorithmNames['comb-sort'],
  description: "**Comb Sort** compares values separated by a gap that shrinks by a factor of about 1.3. Large gaps can move small values away from the end of the array quickly. Once the gap reaches 1, the algorithm repeats adjacent compare-and-swap passes until a full pass makes no swaps.",
  complexity: {
    time: { best: 'Θ(n log n)', average: 'O(n²)', worst: 'O(n²)' },
    space: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
    justifications: {
      timeComplexity: {
        best: 'Even sorted input goes through Θ(log n) gaps. Each pass makes Θ(n) comparisons, so the best case is Θ(n log n).',
        average: 'O(n²) is a general upper bound. Typical performance depends on the gap sequence and input distribution.',
        worst: 'In worst case scenarios the algorithm behaves similarly to Bubble Sort, requiring O(n²) comparisons and swaps across multiple passes.'
      },
      spaceComplexity: {
        best: 'Comb Sort operates in-place, using only a constant number of variables for gap calculation and temporary storage.',
        average: 'Maintains O(1) auxiliary space regardless of input characteristics.',
        worst: 'Space complexity remains O(1) even in worst case scenarios as no additional data structures are required.'
      }
    }
  },

  stable: false,
  inPlace: true,
  online: false,

  advantages: ['Faster than bubble sort for many inputs', 'Simple to implement', 'In-place and constant extra memory'],
  disadvantages: ['Not stable', 'Worst-case still O(n²)'],
  useCases: ['Educational comparisons with bubble and shell sorts', 'Small to medium arrays where simplicity is desired'],
  keyCharacteristics: ['Gap-based comparisons', 'Shrinking gap factor (commonly 1.3)'],
  phases: [
    "Choose a gap: Start with the array length as the gap. Before each pass, divide the gap by the shrink factor (1.3 in the demo), round down, and keep it at least 1.",
    "Compare across the gap: Scan pairs of positions that are exactly one gap apart. Swap pairs whose left value is greater. Large gaps can move small values leftward in one swap.",
    "Finish with adjacent pairs: Keep reducing the gap until it reaches 1. Then repeat passes with adjacent pairs until a full pass makes no swaps.",
  ]
};

