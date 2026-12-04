import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types';

export const radixSortInfo: AlgorithmInfo = {
  name: algorithmNames['radix-sort'],
  description: "**LSD Radix Sort** orders non-negative integers by processing decimal digits from units to the most significant digit. Missing leading digits are treated as zeros. Each digit pass uses a stable Counting Sort, so ties preserve the order established by earlier passes. With d digits and base b, the runtime is Θ(d(n + b)); the decimal version has fixed b = 10 and takes Θ(dn).",
  stable: true,
  inPlace: false,
  online: false,
  complexity: {
    time: { best: 'O(d×n)', average: 'O(d×n)', worst: 'O(d×n)' },
    space: { best: 'O(n + b)', average: 'O(n + b)', worst: 'O(n + b)' },
    justifications: {
      timeComplexity: {
        best: "Always processes d digits with n elements, where d is the number of digits in the maximum number. Each digit requires O(n) time.",
        average: "Consistently O(d×n) regardless of input distribution. Each of the d digits requires one pass through n elements.",
        worst: "Maximum digits d times n elements gives O(d×n) complexity. Performance is independent of data distribution."
      },
      spaceComplexity: {
        best: "Requires auxiliary space for the output array (n elements) and counting array (b=10 for decimal radix), giving O(n + b) space complexity.",
        average: "Consistently O(n + b) auxiliary space for bucket storage and element redistribution regardless of input.",
        worst: "O(n + b) auxiliary space where n is array size and b=10 for decimal radix, independent of data distribution."
      }
    }
  },
  advantages: [
    'Linear time complexity O(d×n) for integers with fixed number of digits',
    'Stable sorting algorithm - maintains relative order of equal elements',
    'Not based on comparisons - can be faster than comparison-based algorithms',
    'Predictable performance - always O(d×n) regardless of input distribution',
    'Can be parallelized effectively for large datasets',
    'Works well with other data types that can be represented as integers'
  ],
  disadvantages: [
    'Only works with integers or data that can be mapped to integers',
    'Requires additional memory space O(n + b) for auxiliary arrays',
    'Performance depends on the number of digits (d) in the largest number',
    'Can be slower than comparison-based algorithms for small datasets',
    'Not an in-place sorting algorithm',
    'Implementation complexity is higher than simple comparison-based sorts'
  ],
  useCases: [
    'Sorting large datasets of integers where d is small relative to n',
    'When stable sorting is required for records with integer keys',
    'Sorting strings of fixed length (treating each character as a digit)',
    'Database indexing and external sorting operations',
    'Sorting IP addresses, postal codes, or other structured numeric data',
    'When comparison operations are expensive or not well-defined'
  ],
  keyCharacteristics: [
    'Non-comparative: Does not compare elements directly',
    'Stable: Preserves relative order of equal elements',
    'Digit-by-digit processing: Sorts from least to most significant digit',
    'Uses counting sort: Employs counting sort as a stable subroutine',
    'Linear in optimal conditions: O(d×n) where d is typically small',
    'Space complexity: Requires O(n + b) additional space'
  ],
  phases: [
    "Start with the least significant digit: For nonnegative decimal integers, start with the units digit. Treat missing higher digits as zero. For example, 7 has a tens digit of 0.",
    "Count digits and compute positions: Count occurrences of digits 0 through 9. Use running totals to find the last output position for each digit.",
    "Place items in stable order: Read from right to left. Put each item in the next available output position for its digit and decrement that position. Items with the same current digit keep their earlier order.",
    "Repeat for higher digits: Use the output as the input for the next digit. Process tens, hundreds, and so on, until the highest digit of the largest value has been handled. Stability preserves the order established by earlier passes when the current digits tie.",
  ]
};
