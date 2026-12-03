import type { DistributionPhase, SortStepDetails } from '../types';
import { CountStrip, DistributionStage, SortingLane } from './DistributionStage';
import { VisualizerTemplate } from './VisualizerTemplate';

interface CountingSortVisualizerProps {
  displayArray: number[];
  steps: SortStepDetails[];
  currentStep: number;
  animationSpeed: number;
}

const phaseLabels: Partial<Record<DistributionPhase, string>> = {
  count: 'Count values',
  prefix: 'Build running totals',
  place: 'Fill output',
};

const counterLabels: Partial<Record<DistributionPhase, string>> = {
  count: 'Value frequencies',
  prefix: 'Running totals in progress',
  place: 'Placement counters',
};

export function CountingSortVisualizer({
  displayArray, steps, currentStep, animationSpeed,
}: CountingSortVisualizerProps) {
  const step = steps[currentStep];
  const sourceIndex = step?.type === 'count-increment' || step?.type === 'count-placement' ? step.indices[0] : undefined;
  const targetIndex = step?.metadata?.toPosition;
  const transfer = sourceIndex !== undefined && targetIndex !== undefined
    ? { from: 'input-' + sourceIndex, to: 'output-' + targetIndex }
    : undefined;
  const counts = step?.metadata?.countArray;
  const output = step?.metadata?.outputArray ?? Array<undefined>(displayArray.length).fill(undefined);
  const stage = step?.metadata?.distributionPhase;
  const isComplete = step?.type === 'set-sorted';
  const isStopped = !!step?.metadata?.stopReason;
  const phase = isStopped ? 'Stopped' : isComplete ? 'Sorted' : (stage && phaseLabels[stage]) ?? 'Ready';
  const counterLabel = stage && counterLabels[stage];

  return (
    <VisualizerTemplate currentStepData={step} currentStep={currentStep} totalSteps={steps.length}
      showColorLegend={false} showComparisonsAndSwaps={false}>
      <DistributionStage
        label="Counting Sort"
        phase={phase}
        description={isStopped ? undefined : step?.metadata?.currentPhase ?? 'Count how often each value occurs, then use those counts to fill the output in order.'}
        steps={steps} currentStep={currentStep} animationSpeed={animationSpeed} transfer={transfer}
      >
        <SortingLane name="input" label="Input array" values={displayArray} sourceIndex={sourceIndex} />
        <SortingLane name="output" label={isComplete ? 'Sorted output' : 'Output array'} values={output} targetIndex={targetIndex} tone="sorted" />
        {counterLabel && counts && (
          <CountStrip counts={counts} activeIndex={step?.metadata?.countIndex} offset={Math.min(...displayArray)}
            label={counterLabel} />
        )}
      </DistributionStage>
    </VisualizerTemplate>
  );
}
