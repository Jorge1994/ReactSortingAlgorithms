import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types/algorithmInfo';

export const cocktailSortInfo: AlgorithmInfo = {
  name: algorithmNames['cocktail-sort'],
  description: '**Cocktail Shaker Sort**, also known as **Bidirectional Bubble Sort**, is an enhanced variation of **Bubble Sort** that addresses one of its key weaknesses: the tendency for small elements to move slowly toward the beginning of the array. While traditional **Bubble Sort** only traverses the array in one direction, **Cocktail Sort** alternates between forward and backward passes. The forward pass moves large elements toward the end, while the backward pass moves small elements toward the beginning. This bidirectional approach can reduce the number of passes required compared to standard **Bubble Sort**, especially when the array has small elements trapped at the end. Despite these improvements, **Cocktail Sort** maintains the same asymptotic complexity as **Bubble Sort** and is primarily used for educational purposes to demonstrate algorithmic variations and improvements over basic sorting methods.',
  complexity: {
    time: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    space: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' },
    justifications: {
      timeComplexity: {
        best: 'When the array is already sorted, the algorithm performs one forward and optionally one backward pass detecting no swaps, allowing early termination in linear time.',
        average: 'On average, the algorithm performs about n/2 forward and backward comparisons per pass leading to O(n²) behavior similar to Bubble Sort.',
        worst: 'In the worst case (reverse-sorted), elements must move many positions, requiring roughly n² comparisons and swaps across passes.'
      },
      spaceComplexity: {
        best: 'In-place algorithm using only a few index variables and counters.',
        average: 'No additional arrays or allocations required beyond constant temporaries.',
        worst: 'Remains O(1) as it sorts the array in place.'
      }
    }
  },
  stable: true,
  adaptive: true,
  inPlace: true,
  online: false,
  advantages: [
    'More efficient than Bubble Sort on certain partially-sorted inputs',
    'Moves elements in both directions which can reduce number of passes',
    'Simple to implement and visualize'
  ],
  disadvantages: [
    'Still quadratic time in average and worst cases',
    'Not as efficient as Quick Sort, Merge Sort or Heap Sort for large datasets'
  ],
  useCases: [
    'Educational demonstrations',
    'Small datasets',
    'When bidirectional bubbling yields fewer passes'
  ],
  keyCharacteristics: [
    'Bidirectional passes (forward and backward) in each iteration',
    'Adaptive with early termination when no swaps occur',
    'In-place and stable'
  ],
  phases: [
    "Sweep right: Compare neighbors from left to right, swapping out-of-order pairs. The largest remaining value reaches the right boundary. Exclude that position from later passes.",
    "Sweep left: Scan the remaining portion from right to left, again swapping out-of-order neighbors. The smallest remaining value reaches the left boundary. Exclude that position from later passes.",
    "Repeat or stop: Alternate directions until at most one position remains. A complete pass in either direction with no swaps also means the remaining portion is sorted.",
  ]
};
