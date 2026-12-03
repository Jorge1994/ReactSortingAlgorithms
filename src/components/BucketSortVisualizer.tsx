import { useMemo } from 'react';
import type { SortStepDetails } from '../types';
import { DistributionStage, SortingLane } from './DistributionStage';
import { VisualizerTemplate } from './VisualizerTemplate';

interface BucketSortVisualizerProps {
  initialArray: number[];
  displayArray: number[];
  steps: SortStepDetails[];
  currentStep: number;
  animationSpeed: number;
}

const phaseLabels = {
  distribute: 'Fill buckets',
  'sort-internal': 'Sort a bucket',
  'bucket-sorted': 'Bucket sorted',
  concatenate: 'Fill output',
};

export function BucketSortVisualizer({
  initialArray, displayArray, steps, currentStep, animationSpeed,
}: BucketSortVisualizerProps) {
  const step = steps[currentStep];
  const operation = step?.metadata?.operationType;
  const buckets = step?.metadata?.buckets ?? [];
  const activeBucket = step?.metadata?.bucketIndex;
  const [index, localTarget] = step?.indices ?? [];
  const isComplete = !!step && currentStep === steps.length - 1;
  const isCollecting = operation === 'concatenate';
  const collected = isComplete ? displayArray.length
    : isCollecting ? (index ?? 0) + (step.type === 'set-sorted' ? 1 : 0)
    : 0;
  const distributed = buckets.reduce((total, bucket) => total + bucket.length, 0);
  const input = initialArray.map((value, position) => position < distributed ? undefined : value);
  const output = displayArray.map((value, position) => position < collected ? value : undefined);
  const isDistribution = operation === 'distribute' && activeBucket !== undefined && index !== undefined;
  const isShift = operation === 'sort-internal' && localTarget !== undefined && activeBucket !== undefined;
  const isCollection = isCollecting && activeBucket !== undefined && index !== undefined;
  const precedingEntries = activeBucket === undefined ? 0
    : buckets.slice(0, activeBucket).reduce((total, bucket) => total + bucket.length, 0);
  const bucketSlot = activeBucket === undefined ? undefined
    : isCollection ? index - precedingEntries
    : buckets[activeBucket].length - (step?.type === 'highlight' ? 0 : 1);
  const transfer = isDistribution && step.type === 'bucket-operation'
    ? { from: 'input-' + index, to: 'bucket-' + activeBucket + '-' + bucketSlot }
    : isShift ? { from: 'bucket-' + activeBucket + '-' + index, to: 'bucket-' + activeBucket + '-' + localTarget }
    : isCollection && step.type === 'set-sorted'
      ? { from: 'bucket-' + activeBucket + '-' + bucketSlot, to: 'output-' + index }
      : undefined;

  const sortedAt = useMemo(() => {
    const result = new Map<number, number>();
    steps.forEach((frame, position) => {
      const bucketIndex = frame.metadata?.bucketIndex;
      if (frame.metadata?.operationType === 'bucket-sorted' && bucketIndex !== undefined) {
        result.set(bucketIndex, position);
      }
    });
    return result;
  }, [steps]);

  let bucketStart = 0;
  return (
    <VisualizerTemplate currentStepData={step} currentStep={currentStep} totalSteps={steps.length}
      showColorLegend={false} showComparisonsAndSwaps={false}>
      <DistributionStage
        label="Bucket Sort"
        phase={isComplete ? 'Sorted' : operation ? phaseLabels[operation] : 'Ready'}
        description={step?.metadata?.currentPhase ?? 'Group values into buckets by range, sort each bucket, then join them in order.'}
        steps={steps} currentStep={currentStep} animationSpeed={animationSpeed} transfer={transfer}
      >
        <SortingLane name="input" label="Input array" values={input} sourceIndex={isDistribution ? index : undefined} />
        {buckets.length > 0 && (
          <section className="distribution-buckets" aria-label="Buckets">
            {buckets.map((bucket, bucketIndex) => {
              const start = bucketStart;
              bucketStart += bucket.length;
              const values = bucket.map((value, position) => start + position < collected ? undefined : value);
              const active = activeBucket === bucketIndex;
              if (active && isDistribution && step?.type === 'highlight') values.push(undefined);
              const sourceIndex = active && isCollection ? bucketSlot
                : active && operation === 'sort-internal' ? index
                : undefined;
              const targetIndex = active && isDistribution ? bucketSlot
                : active && isShift ? localTarget : undefined;
              const tone = (sortedAt.get(bucketIndex) ?? Infinity) <= currentStep || isCollecting ? 'sorted' : 'bucket';

              return <SortingLane key={bucketIndex} name={'bucket-' + bucketIndex} label={'Bucket ' + bucketIndex}
                values={values} sourceIndex={sourceIndex} targetIndex={targetIndex} tone={tone} />;
            })}
          </section>
        )}
        <SortingLane name="output" label={isComplete ? 'Sorted output' : 'Output array'} values={output} tone="sorted"
          targetIndex={isCollection ? index : undefined} />
      </DistributionStage>
    </VisualizerTemplate>
  );
}
