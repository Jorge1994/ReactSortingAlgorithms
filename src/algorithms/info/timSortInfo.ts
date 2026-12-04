import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types';

export const timSortInfo: AlgorithmInfo = {
  name: algorithmNames['tim-sort'],
  description: "**Timsort** is a stable adaptive hybrid created by Tim Peters. It detects ordered runs, extends short runs with insertion sort, and merges neighbouring runs. CPython uses a Powersort-based merge policy, and OpenJDK uses TimSort for object arrays; primitive arrays have separate implementations. The visualizer illustrates natural runs. The copyable examples use fixed-size runs and illustrate a simpler insertion-sort/merge-sort hybrid.",
  complexity: {
    time: { 
      best: 'O(n)', 
      average: 'O(n log n)', 
      worst: 'O(n log n)' 
    },
    space: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)'
    },
    justifications: {
      timeComplexity: {
        best: "A single already ordered run can be detected in one linear scan.",
        average: "Run lengths depend on the input and implementation. When many runs must be merged, O(n log n) is a standard bound.",
        worst: "Even when no natural runs exist, Tim Sort creates artificial runs using insertion sort and merges them in O(n log n) time"
      },
      spaceComplexity: {
        best: "A single ascending run requires no merge buffer and only constant working space.",
        average: "Requires O(n) auxiliary space for temporary arrays during merge operations", 
        worst: "Requires O(n) auxiliary space for temporary arrays during merge operations"
      }
    }
  },
  stable: true,
  adaptive: true,
  inPlace: false,
  online: false,
  advantages: [
    "Excellent performance on real-world data with existing patterns",
    "Stable sorting algorithm (preserves relative order of equal elements)",
    "Adaptive - performs better on partially sorted data",
    "Optimized for common patterns in real-world datasets",
    "Related variants underpin CPython list sorting and OpenJDK object-array sorting",
    "Combines the best of insertion sort (for small arrays) and merge sort (for large arrays)",
    "Guaranteed O(n log n) worst-case performance"
  ],
  disadvantages: [
    "More complex to implement than basic sorting algorithms",
    "Requires additional memory space proportional to array size",
    "Overhead of run detection and merging logic",
    "May not be optimal for completely random data",
    "Implementation complexity makes it harder to understand for beginners"
  ],
  useCases: [
    "Default sorting algorithm in production programming languages",
    "Sorting large datasets with existing partial order",
    "Applications requiring stable sorting behavior",
    "Real-world data sorting where patterns are common",
    "Library implementations where reliability is crucial",
    "Systems where both worst-case guarantees and average-case performance matter"
  ],
  keyCharacteristics: [
    "Hybrid algorithm combining insertion sort and merge sort",
    "Identifies and exploits existing ordered sequences (runs)",
    "Extends runs shorter than the chosen minimum with insertion sort",
    "Employs sophisticated merging strategy for larger sequences",
    "Stable sorting preserves order of equal elements",
    "Adaptive performance based on input data patterns",
    "Optimized for real-world data distributions"
  ],
  phases: [
    "Find a natural run: Scan from left to right for a stretch of neighboring values in order. In this version a run can be nondecreasing, allowing ties, or strictly decreasing. Reverse a decreasing run to make it ascending. The strict comparison keeps ties from being reversed.",
    "Extend short runs: If a run is shorter than the chosen minimum and values remain, insert following values into it using Insertion Sort. Binary search can locate the insertion point.",
    "Merge neighboring runs: Keep track of sorted runs waiting to be merged. A merge policy decides which adjacent runs to combine. When equal keys meet during a forward merge, take the left item first to preserve stability.",
    "Finish merging: After scanning the input, merge any remaining neighboring runs until one sorted run covers the array.",
  ]
};
