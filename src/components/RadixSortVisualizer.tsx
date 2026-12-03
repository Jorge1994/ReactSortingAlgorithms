import type { SortStepDetails } from '../types';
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

export function RadixSortVisualizer({
  displayArray, steps, currentStep, animationSpeed,
}: RadixSortVisualizerProps) {
  const step = steps[currentStep];
  const [first, second] = step?.indices ?? [];
  const isCopyBack = step?.type === 'swap' && first !== undefined && second === undefined;
  const isPlacement = step?.type === 'swap' && second !== undefined;
  const sourceIndex = step?.type === 'compare' || isPlacement ? first : undefined;
  const placeName = step?.digitPosition === undefined ? undefined
    : ['Units', 'Tens', 'Hundreds'][step.digitPosition] ?? '10^' + step.digitPosition;
  const auxiliary = step?.auxiliaryArray?.length
    ? step.auxiliaryArray
    : Array<undefined>(displayArray.length).fill(undefined);
  const transfer = isCopyBack ? { from: 'aux-' + first, to: 'main-' + first }
    : isPlacement ? { from: 'main-' + first, to: 'aux-' + second }
    : undefined;
  const isComplete = step?.type === 'set-sorted' && currentStep === steps.length - 1;
  const phase = isComplete ? 'Sorted'
    : isCopyBack ? 'Copy back'
    : isPlacement ? 'Place by digit'
    : step?.type === 'compare' ? 'Count digits'
    : placeName ? placeName + ' pass'
    : step ? 'Prepare' : 'Ready';

  return (
    <VisualizerTemplate currentStepData={step} currentStep={currentStep} totalSteps={steps.length}
      showColorLegend={false} showComparisonsAndSwaps={false}>
      <DistributionStage
        label="Radix Sort"
        phase={phase}
        description={step?.metadata?.currentPhase ?? 'Press Play to start sorting by digit, beginning with the units.'}
        steps={steps} currentStep={currentStep} animationSpeed={animationSpeed} transfer={transfer}
      >
        <SortingLane name="main" label="Main array" values={displayArray}
          sourceIndex={sourceIndex} targetIndex={isCopyBack ? first : undefined}
          digitPosition={step?.digitPosition} tone={isComplete ? 'sorted' : undefined} />
        <SortingLane name="aux" label="Auxiliary array" values={auxiliary}
          sourceIndex={isCopyBack ? first : undefined} targetIndex={isPlacement ? second : undefined} />
        {!!step?.countArray?.length && (
          <CountStrip counts={step.countArray} activeIndex={step.countIndex}
            label={placeName ? 'Digit counts and positions · ' + placeName : 'Digit counts and positions'} />
        )}
      </DistributionStage>
    </VisualizerTemplate>
  );
}
