import { algorithmNames } from '../catalogue';
import type { AlgorithmInfo } from '../../types';

export const bucketSortInfo: AlgorithmInfo = {
  name: algorithmNames['bucket-sort'],
  description: '**Bucket Sort** is a distribution-based sorting algorithm that works by dividing the input into several buckets, each representing a range of values, then sorting each bucket individually before concatenating them to produce the final sorted array. The algorithm\'s effectiveness depends heavily on how evenly the input data is distributed across the buckets. When elements are uniformly distributed, each bucket contains roughly the same number of elements, leading to optimal performance. The individual buckets are typically sorted using a simple algorithm like **Insertion Sort**, which performs well on small datasets. **Bucket Sort** is particularly effective for sorting floating-point numbers in a known range or when the input has a uniform distribution, making it popular in scenarios where the data characteristics are well understood.',
  complexity: {
    time: { best: 'Θ(n + k)', average: 'Θ(n + k + n²/k)', worst: 'Θ(n² + k)' },
    space: { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)' },
    justifications: {
      timeComplexity: {
        best: 'When every bucket is already internally sorted, distribution, insertion sort scans and concatenation take Θ(n + k) total time.',
        average: 'For independent keys distributed uniformly across k buckets, the expected sum of squared bucket sizes is Θ(n + n²/k). Including bucket setup gives Θ(n + k + n²/k), which is linear when k is proportional to n.',
        worst: 'If a single bucket receives a linear number of reverse-ordered keys, insertion sort takes Θ(n²), plus Θ(k) to initialize and scan the buckets.'
      },
      spaceComplexity: {
        best: 'Requires space for k buckets plus the original array, giving O(n + k) space complexity.',
        average: 'Requires space for k buckets plus the original array, giving O(n + k) space complexity.',
        worst: 'Requires space for k buckets plus the original array, giving O(n + k) space complexity.'
      }
    }
  },
  stable: true,
  inPlace: false,
  online: false,
  advantages: [
    'Expected linear time with uniformly distributed keys and k proportional to n',
    'Naturally parallel - buckets can be sorted independently',
    'Stable sorting algorithm - maintains relative order of equal elements',
    'Good cache performance due to spatial locality within buckets',
    'Adaptable bucket count based on data characteristics'
  ],
  disadvantages: [
    'Requires prior knowledge of input distribution for optimal performance',
    'Can take quadratic time when reverse-ordered values cluster in one bucket',
    'Additional space overhead for maintaining buckets',
    'Not in-place - requires extra memory proportional to input size',
    'Performance depends heavily on bucket distribution strategy'
  ],
  useCases: [
    'Sorting floating-point numbers with known range',
    'Data with known uniform distribution patterns',
    'Parallel sorting implementations across multiple processors',
    'Partitioning input into ordered ranges before sorting each range',
    'Preprocessing step for other algorithms requiring sorted buckets'
  ],
  keyCharacteristics: [
    'Distribution-based sorting using multiple buckets',
    'Uses insertion sort for internal bucket sorting',
    'The demo uses a small bucket count chosen for readability',
    'Three distinct phases: distribution, internal sorting, concatenation',
    'Performance highly dependent on input data distribution'
  ],
  phases: [
    "Choose bucket ranges: Divide the span from the minimum to the maximum into ordered value ranges. Each bucket holds the values in one range.",
    "Distribute the values: Scan the input and append each value to its matching bucket.",
    "Sort each bucket: Sort buckets that contain several values. The demo uses Insertion Sort within each bucket.",
    "Join the buckets: Read the buckets in order from lowest range to highest. Values in an earlier bucket already precede values in any later bucket, so no further merge comparisons are needed.",
  ]
};
