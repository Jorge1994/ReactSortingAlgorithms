import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types';

export const heapSortInfo: AlgorithmInfo = {
  name: algorithmNames['heap-sort'],
  description: "**Heap Sort** builds a max heap, then repeatedly moves its largest element to the end of the unsorted region and restores the heap. Building the heap takes linear time. Each extraction takes at most logarithmic time, giving a worst-case bound of O(n log n). The recursive version uses the call stack; iterative sift-down uses constant auxiliary space.",
  stable: false,
  inPlace: true,
  online: false,
  complexity: {
    time: { 
      best: 'Θ(n)',
      average: 'O(n log n)', 
      worst: 'O(n log n)' 
    },
    space: {
      best: 'Θ(1)',
      average: 'O(log n)', 
      worst: 'O(log n)'
    },
    justifications: {
      timeComplexity: {
        best: "For equal keys, sift-down stops after checking the children, so heap construction and all extractions together take Θ(n). With distinct keys the standard best case is Θ(n log n).",
        average: "The algorithm performs two main phases: building the initial heap takes O(n) time, and extracting n elements from the heap takes O(n log n) time since each extraction requires O(log n) time to heapify. The dominant factor is O(n log n).",
        worst: "The worst case occurs when the heap property is maximally violated after each extraction, requiring the maximum number of comparisons and swaps during heapify operations. However, this still results in O(n log n) time complexity due to the logarithmic height of the heap."
      },
      spaceComplexity: {
        best: "Equal keys cause no recursive descent, so the call stack uses Θ(1) space.",
        average: "Average case maintains O(log n) space complexity as the heap structure ensures logarithmic depth for all heapify operations.",
        worst: "Worst case also remains O(log n) as the heap height is always logarithmic. Alternative iterative implementation can achieve O(1) auxiliary space complexity by avoiding recursion entirely."
      }
    }
  },
  advantages: [
    "Worst-case time is O(n log n)",
    "In-place sorting - can achieve O(1) auxiliary space with iterative implementation", 
    "Predictable worst-case bound",
    "Can be used as a building block for other algorithms like heap-based priority queues",
    "Stable performance makes it suitable for real-time systems",
    "Requires no separate array for merging"
  ],
  disadvantages: [
    "Not a stable sort - equal elements may be reordered relative to their original positions",
    "Generally slower than quicksort in practice despite same average complexity",
    "Poor cache locality due to heap structure access patterns",
    "More complex to implement correctly than simpler algorithms",
    "The constant factors in the O(n log n) complexity are relatively high",
    "Not adaptive - doesn't take advantage of existing order in the input"
  ],
  useCases: [
    "When guaranteed O(n log n) performance is required regardless of input",
    "In memory-constrained environments where O(1) space complexity is crucial",
    "For implementing priority queues and heap-based data structures",
    "In real-time systems where predictable performance is essential",
    "When you need an in-place sort with good worst-case guarantees",
    "As part of hybrid sorting algorithms for specific ranges"
  ],
  keyCharacteristics: [
    "Uses a binary heap data structure built within the original array",
    "Two-phase algorithm: heap construction followed by repeated extraction",
    "Each extraction maintains the heap property through heapification",
    "Parent-child relationships follow the heap property (parent ≥ children for max heap)",
    "The heap shrinks with each extraction until only one element remains",
    "Heapify operation has O(log n) complexity due to tree height"
  ],
  phases: [
    "Build a max heap: Treat the array as a binary tree. Starting at the last parent and working toward the root, move any parent that is smaller than its largest child down. The root then holds the maximum.",
    "Place the maximum at the end: Swap the root with the last element of the heap. That position is final, so exclude it from the heap.",
    "Restore the heap and repeat: Move the new root down until it is at least as large as its children. Repeat extraction until the heap has only one element left.",
  ]
};
