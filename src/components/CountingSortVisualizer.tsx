import type { SortStepDetails } from '../types';
import { CountStrip, DistributionStage, SortingLane } from './DistributionStage';
import { VisualizerTemplate } from './VisualizerTemplate';

interface CountingSortVisualizerProps {
  displayArray: number[];
  steps: SortStepDetails[];
  currentStep: number;
  animationSpeed: number;
}

const phaseLabels: Partial<Record<SortStepDetails['type'], string>> = {
  'counting-phase': 'Prepare',
  'count-increment': 'Count values',
  'count-prefix': 'Accumulate counts',
  'count-placement': 'Write output',
  'set-sorted': 'Sorted',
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

  return (
    <VisualizerTemplate currentStepData={step} currentStep={currentStep} totalSteps={steps.length}
      showColorLegend={false} showComparisonsAndSwaps={false}>
      <DistributionStage
        label="Counting Sort"
        phase={step ? phaseLabels[step.type] ?? 'Counting' : 'Ready'}
        description={step?.metadata?.currentPhase ?? 'Press Play to count each value and build the sorted output.'}
        steps={steps} currentStep={currentStep} animationSpeed={animationSpeed} transfer={transfer}
      >
        <SortingLane name="input" label="Input array" values={displayArray} sourceIndex={sourceIndex} />
        <SortingLane name="output" label="Sorted output" values={output} targetIndex={targetIndex} tone="sorted" />
        {counts && (
          <CountStrip counts={counts} activeIndex={step?.metadata?.countIndex} offset={Math.min(...displayArray)}
            label={step?.type === 'count-increment' ? 'Value counts' : 'Counts and output positions'} />
        )}
      </DistributionStage>
    </VisualizerTemplate>
  );
}
