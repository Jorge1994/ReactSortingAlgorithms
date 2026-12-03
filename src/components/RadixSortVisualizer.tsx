import type { DistributionPhase, SortStepDetails } from '../types';
import { CountStrip, DistributionStage, SortingLane } from './DistributionStage';
import { VisualizerTemplate } from './VisualizerTemplate';

interface RadixStepDetails extends SortStepDetails {
  countArray?: number[];
  auxiliaryArray?: (number | undefined)[];
  digitPosition?: number;
  countIndex?: number;
}

interface RadixSortVisualizerProps {
  displayArray: number[];
  steps: RadixStepDetails[];
  currentStep: number;
  animationSpeed: number;
}

const phaseLabels: Record<DistributionPhase, string> = {
  count: 'Count digits',
  prefix: 'Build running totals',
  place: 'Place by digit',
  copy: 'Copy back',
  'pass-complete': 'Pass complete',
};

const counterLabels: Partial<Record<DistributionPhase, string>> = {
  count: 'Digit frequencies',
  prefix: 'Running totals in progress',
  place: 'Placement counters',
};

export function RadixSortVisualizer({
  displayArray, steps, currentStep, animationSpeed,
}: RadixSortVisualizerProps) {
  const step = steps[currentStep];
  const [first, second] = step?.indices ?? [];
  const isCopyBack = step?.type === 'swap' && first !== undefined && second === undefined;
  const isPlacement = step?.type === 'swap' && second !== undefined;
  const sourceIndex = step?.type === 'compare' || isPlacement ? first : undefined;
  const placeName = step?.digitPosition === undefined ? undefined
    : ['Units', 'Tens', 'Hundreds', 'Thousands'][step.digitPosition] ?? '10^' + step.digitPosition;
  const auxiliary = step?.auxiliaryArray?.length
    ? step.auxiliaryArray
    : Array<undefined>(displayArray.length).fill(undefined);
  const transfer = isCopyBack ? { from: 'aux-' + first, to: 'main-' + first }
    : isPlacement ? { from: 'main-' + first, to: 'aux-' + second }
    : undefined;
  const isComplete = step?.type === 'set-sorted';
  const stage = step?.metadata?.distributionPhase;
  const isStopped = !!step?.metadata?.stopReason;
  const phase = isStopped ? 'Stopped' : isComplete ? 'Sorted'
    : stage && placeName ? `${placeName} · ${phaseLabels[stage]}` : step ? 'Prepare' : 'Ready';
  const counterLabel = stage && counterLabels[stage];

  return (
    <VisualizerTemplate currentStepData={step} currentStep={currentStep} totalSteps={steps.length}
      showColorLegend={false} showComparisonsAndSwaps={false}>
      <DistributionStage
        label="Radix Sort"
        phase={phase}
        description={isStopped ? undefined : step?.metadata?.currentPhase ?? 'Sort one digit at a time, starting with the units.'}
        steps={steps} currentStep={currentStep} animationSpeed={animationSpeed} transfer={transfer}
      >
        <SortingLane name="main" label="Main array" values={displayArray}
          sourceIndex={sourceIndex} targetIndex={isCopyBack ? first : undefined}
          digitPosition={step?.digitPosition} tone={isComplete ? 'sorted' : undefined} />
        <SortingLane name="aux" label="Auxiliary array" values={auxiliary}
          sourceIndex={isCopyBack ? first : undefined} targetIndex={isPlacement ? second : undefined} />
        {counterLabel && step?.countArray && (
          <CountStrip counts={step.countArray} activeIndex={step.countIndex}
            label={counterLabel} />
        )}
      </DistributionStage>
    </VisualizerTemplate>
  );
}
