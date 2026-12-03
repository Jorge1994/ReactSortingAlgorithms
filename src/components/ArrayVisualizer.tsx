import { useLayoutEffect, useMemo, useRef, type CSSProperties } from 'react';
import type { SortStepDetails } from '../types';
import { findSwappedPositions } from '../utils/arrayMotion';
import { VisualizerTemplate } from './VisualizerTemplate';
import './ArrayVisualizer.css';

const stepLabels: Partial<Record<SortStepDetails['type'], string>> = {
  compare: 'Compare',
  swap: 'Swap',
  move: 'Write',
  'clear-for-merge': 'Prepare merge',
  'set-sorted': 'In final position',
  'temp-sorted': 'Sorted section',
  highlight: 'Inspect',
};

interface ArrayVisualizerProps {
  initialArray: number[];
  displayArray: number[];
  steps: SortStepDetails[];
  currentStep: number;
  animationSpeed: number;
}

export function ArrayVisualizer({
  initialArray,
  displayArray,
  steps,
  currentStep,
  animationSpeed,
}: ArrayVisualizerProps) {
  const plot = useRef<HTMLDivElement>(null);
  const previous = useRef<{ steps: SortStepDetails[]; index: number; values: number[] } | null>(null);
  const step = steps[currentStep];
  const maxValue = useMemo(() => Math.max(1, ...initialArray), [initialArray]);

  const sortedAt = useMemo(() => {
    const firstSortedStep = new Map<number, number>();
    steps.forEach((frame, stepIndex) => {
      if (frame.type !== 'set-sorted') return;
      for (const index of frame.indices) {
        if (!firstSortedStep.has(index)) firstSortedStep.set(index, stepIndex);
      }
    });
    return firstSortedStep;
  }, [steps]);

  useLayoutEffect(() => {
    const last = previous.current;
    previous.current = { steps, index: currentStep, values: displayArray };

    if (
      !plot.current || !last || last.steps !== steps ||
      Math.abs(currentStep - last.index) !== 1 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    const duration = Math.min(380, animationSpeed * 0.8);
    const animations: Animation[] = [];
    const animateSlot = (index: number, keyframes: Keyframe[]) => {
      const bar = plot.current?.children.item(index)?.firstElementChild;
      if (bar?.animate) animations.push(bar.animate(keyframes, { duration, easing: 'ease-out' }));
    };

    const crossed = step?.type === 'swap' || steps[last.index]?.type === 'swap'
      ? findSwappedPositions(last.values, displayArray)
      : undefined;

    if (crossed) {
      const [left, right] = crossed;
      const leftSlot = plot.current.children.item(left);
      const rightSlot = plot.current.children.item(right);
      if (leftSlot instanceof HTMLElement && rightSlot instanceof HTMLElement) {
        const distance = rightSlot.offsetLeft - leftSlot.offsetLeft;
        animateSlot(left, [
          { transform: 'translateX(' + distance + 'px)' },
          { transform: 'translate(' + distance / 2 + 'px, -12px)' },
          { transform: 'translate(0)' },
        ]);
        animateSlot(right, [{ transform: 'translateX(' + -distance + 'px)' }, { transform: 'translateX(0)' }]);
      }
    } else {
      displayArray.forEach((value, index) => {
        const lastValue = last.values[index];
        if (value === -1 || value === lastValue) return;
        const previousHeight = lastValue > 0 ? Math.max(lastValue / maxValue, 0.012) : 0;
        const height = Math.max(value / maxValue, 0.012);
        animateSlot(index, [
          { transform: 'scaleY(' + previousHeight / height + ')', opacity: lastValue === -1 ? 0 : 1 },
          { transform: 'scaleY(1)', opacity: 1 },
        ]);
      });
    }

    return () => animations.forEach(animation => animation.cancel());
  }, [animationSpeed, currentStep, displayArray, maxValue, step, steps]);

  const active = step?.indices.filter(index => index >= 0 && index < displayArray.length) ?? [];
  const activeIndices = new Set(active);
  const complete = step?.type === 'set-sorted' && currentStep === steps.length - 1;
  const phase = step?.metadata?.currentPhase;
  const description = phase?.includes(' ') ? phase
    : complete ? 'All elements are in order.'
    : !step ? 'Press Play to start the animation.' : undefined;
  const maxLabels = displayArray.length <= 14 ? 'compact'
    : displayArray.length <= 20 ? 'regular'
    : displayArray.length <= 40 ? 'wide' : undefined;

  return (
    <VisualizerTemplate currentStepData={step} currentStep={currentStep} totalSteps={steps.length}>
      <section className="sorting-chart" aria-label="Array visualization">
        <header className="sorting-chart-header">
          <h3>Array <span>{displayArray.length} elements</span></h3>
          <span className="sorting-chart-phase" data-state={step?.type}>
            {complete ? 'Sorted' : step ? stepLabels[step.type] ?? 'Sorting' : 'Ready'}
          </span>
        </header>

        <div className="sorting-chart-body">
          <div className="sorting-chart-axis" aria-hidden="true">
            <span>{maxValue}</span><span>{Math.floor(maxValue / 2)}</span><span>0</span>
          </div>
          <div
            className="sorting-chart-plot"
            ref={plot}
            role="img"
            aria-label="Bar heights represent array values. Highlighted bars are involved in the current operation."
            style={{ '--columns': Math.max(1, displayArray.length) } as CSSProperties}
          >
            {displayArray.map((value, index) => {
              const isActive = activeIndices.has(index);
              const state = (sortedAt.get(index) ?? Infinity) <= currentStep
                ? 'set-sorted'
                : isActive ? step?.type : undefined;

              return (
                <div key={index} className="sorting-chart-slot" data-state={state} data-active={isActive || undefined}>
                  {value === -1 ? (
                    <div className="sorting-chart-empty" />
                  ) : (
                    <div className="sorting-chart-bar" style={{ height: Math.max(value / maxValue * 100, 1.2) + '%' }}>
                      {maxLabels && <span className="sorting-chart-value" data-visibility={maxLabels}>{value}</span>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {description && <p className="sorting-chart-detail">{description}</p>}
      </section>
    </VisualizerTemplate>
  );
}
