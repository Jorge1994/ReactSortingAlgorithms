// Core interfaces for the sorting algorithm visualizer

export type DistributionPhase = 'count' | 'prefix' | 'place' | 'copy' | 'pass-complete';

export interface SortStep {
  type: 'compare' | 'swap' | 'set-sorted' | 'highlight' | 'temp-sorted' | 'move' | 'clear-for-merge' | 'counting-phase' | 'count-increment' | 'count-prefix' | 'count-placement' | 'bucket-operation';
  indices: number[];
  array: number[];
  metadata?: {
    comparisons: number;
    swaps: number;
    writes?: number;
    currentPhase?: string;
    distributionPhase?: DistributionPhase;
    stopReason?: string;
    executionTime?: number; // in milliseconds
    fromValue?: number; // for move operations
    toPosition?: number; // for move operations
    mergeSlots?: number[]; // for merge operations - original values being merged
    countArray?: number[]; // for counting sort - count array
    outputArray?: number[]; // for counting sort - output array
    currentValue?: number; // for counting sort - current value being processed
    countIndex?: number; // for counting sort - index in count array
    buckets?: number[][]; // for bucket sort - all buckets state
    bucketIndex?: number; // for bucket sort - target bucket index
    elementValue?: number; // for bucket sort - element being moved
    operationType?: 'distribute' | 'sort-internal' | 'bucket-sorted' | 'concatenate'; // for bucket sort - operation type
  };
}

export type SortStepDetails = Omit<SortStep, 'array'>;

export interface AlgorithmComplexity {
  time: {
    best: string;
    average: string;
    worst: string;
  };
  space: {
    best: string;
    average: string;
    worst: string;
  };
  justifications: {
    timeComplexity: {
      best: string;
      average: string;
      worst: string;
    };
    spaceComplexity: {
      best: string;
      average: string;
      worst: string;
    };
  };
}

export interface SortingAlgorithm {
  name: string;
  description: string;
  execute: (array: number[]) => SortStep[];
  record: (array: number[], emit: (step: SortStep) => void) => void;
  complexity: AlgorithmComplexity;
}
