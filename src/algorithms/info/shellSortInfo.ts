import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types/algorithmInfo';

export const shellSortInfo: AlgorithmInfo = {
  name: algorithmNames['shell-sort'],
  description: '**Shell Sort** is an innovative generalization of **Insertion Sort** that overcomes the fundamental limitation of moving elements only one position at a time. Created by Donald Shell in 1959, this algorithm introduces the concept of a \'gap\' or \'increment\' sequence, allowing elements to be compared and moved across larger distances initially, then gradually reducing the gap until it becomes 1 (at which point it performs a final **Insertion Sort** pass). This approach helps move elements closer to their final positions early in the process, significantly reducing the number of shifts required compared to standard **Insertion Sort**. The choice of gap sequence dramatically affects performance - the halving sequence used here has a quadratic worst case, while some other sequences have better worst-case bounds. **Shell Sort** is particularly valuable when **Quicksort** is undesirable due to its worst-case behavior, and when constant space complexity is required.',

  stable: false,
  inPlace: true,
  online: false,

  complexity: {
    time: {
      best: 'O(n log n)',
      average: 'Gap-dependent',
      worst: 'O(n²)'
    },
    space: {
      best: 'O(1)',
      average: 'O(1)',
      worst: 'O(1)'
    },
    justifications: {
      timeComplexity: {
        best: 'With a good gap sequence and nearly sorted input fewer operations are needed, approaching O(n log n)',
        average: 'Depends on the gap sequence and on the distribution of inputs. This demo uses Shell’s halving sequence.',
        worst: 'With poor gap choices it can degrade to O(n²) similar to insertion sort'
      },
      spaceComplexity: {
        best: 'Performs sorting in-place using only constant extra memory',
        average: 'O(1) additional space regardless of input size',
        worst: 'O(1) additional space'
      }
    }
  },

  advantages: [
    'Improves insertion sort by moving elements over large gaps first',
    'In-place: requires only a constant amount of extra memory',
    'Typically performs well in practice for medium-sized arrays'
  ],

  disadvantages: [
    'Not stable',
    'Performance depends on gap sequence; worst-case can be O(n²)',
    'Harder to analyze theoretically than simpler sorts'
  ],

  useCases: [
    'General-purpose in-place sorting when a simple, practical algorithm is desired',
    'Medium-sized arrays where a full n log n algorithm may be overkill',
    'As an educational example of gap-based refinement of insertion sort'
  ],

  keyCharacteristics: [
    'Uses a diminishing gap sequence to partially sort the array before final insertion sort',
    'Operates in-place with constant extra space',
    'Not stable in general',
    'Performance strongly influenced by gap choice'
  ],

  phases: [
    "Choose a gap: The gap determines which positions belong to the same group. With a gap of 3, for example, positions 0, 3, and 6 form one group.",
    "Insertion-sort each group: Compare and shift values within each group using the current gap. This lets some values move long distances early on.",
    "Reduce the gap and finish: Repeat for smaller gaps. The demo starts at ⌊n/2⌋ and halves the gap each round. When the gap is 1, the whole array forms one group and the final Insertion Sort completes the ordering.",
  ]
};
