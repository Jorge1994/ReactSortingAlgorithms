import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import type { SortStepDetails } from '../types';
import './DistributionStage.css';

export interface SortTransfer {
  from: string;
  to: string;
}

interface DistributionStageProps {
  label: string;
  phase: string;
  description?: string;
  steps: SortStepDetails[];
  currentStep: number;
  animationSpeed: number;
  transfer?: SortTransfer;
  children: ReactNode;
}

export function DistributionStage({
  label, phase, description, steps, currentStep, animationSpeed, transfer, children,
}: DistributionStageProps) {
  const stage = useRef<HTMLElement>(null);
  const previous = useRef<{ steps: SortStepDetails[]; index: number; transfer?: SortTransfer }>(null);
  const duration = Math.min(380, animationSpeed * 0.8);
  const { from, to } = transfer ?? {};

  useLayoutEffect(() => {
    const last = previous.current;
    const currentTransfer = from && to ? { from, to } : undefined;
    previous.current = { steps, index: currentStep, transfer: currentTransfer };
    if (!stage.current || !last || last.steps !== steps ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const direction = currentStep - last.index;
    const movement = direction === 1 ? currentTransfer
      : direction === -1 && last.transfer ? { from: last.transfer.to, to: last.transfer.from }
      : undefined;
    if (!movement) return;

    const origin = stage.current.querySelector(`[data-slot="${movement.from}"]`);
    const destination = stage.current.querySelector(`[data-slot="${movement.to}"] .distribution-value`);
    if (!origin || !destination?.animate) return;

    const start = origin.getBoundingClientRect();
    const end = destination.getBoundingClientRect();
    const x = start.left + (start.width - end.width) / 2 - end.left;
    const y = start.top + (start.height - end.height) / 2 - end.top;
    const animation = destination.animate(
      [{ transform: `translate(${x}px, ${y}px)` }, { transform: 'translate(0)' }],
      { duration, easing: 'cubic-bezier(.22,.7,.25,1)' },
    );
    return () => animation.cancel();
  }, [steps, currentStep, from, to, duration]);

  return (
    <section
      ref={stage}
      className="sorting-chart distribution-stage"
      aria-label={label}
      style={{ '--step-duration': `${duration}ms` } as CSSProperties}
    >
      <header className="sorting-chart-header distribution-heading">
        <h3>{label}</h3>
        <span className="sorting-chart-phase" data-state={transfer ? 'move' : undefined}>{phase}</span>
      </header>
      {description && <p className="distribution-description">{description}</p>}
      {children}
    </section>
  );
}

interface SortingLaneProps {
  name: string;
  label: string;
  values: readonly (number | undefined)[];
  sourceIndex?: number;
  targetIndex?: number;
  digitPosition?: number;
  tone?: 'bucket' | 'sorted';
}

export function SortingLane({ name, label, values, sourceIndex, targetIndex, digitPosition, tone }: SortingLaneProps) {
  return (
    <div className="distribution-lane" data-tone={tone}>
      <h4>{label}</h4>
      {values.length === 0 ? <p className="distribution-empty">Empty</p> : (
        <ol className="distribution-cells" aria-label={label}>
          {values.map((value, index) => {
            const state = index === targetIndex ? 'target' : index === sourceIndex ? 'source' : undefined;
            const digits = value !== undefined && index === sourceIndex && digitPosition !== undefined
              ? String(value).padStart(digitPosition + 1, '0')
              : undefined;
            const digitIndex = digits === undefined ? 0 : digits.length - 1 - (digitPosition ?? 0);
            return (
              <li
                key={index}
                className="distribution-cell"
                data-slot={`${name}-${index}`}
                data-active={state}
                aria-label={`Position ${index}: ${value ?? 'empty'}`}
              >
                {value === undefined ? <span className="distribution-placeholder" aria-hidden="true">·</span> : (
                  <span className="distribution-value">
                    {digits === undefined ? value : (
                      <>{digits.slice(0, digitIndex)}<mark>{digits[digitIndex]}</mark>{digits.slice(digitIndex + 1)}</>
                    )}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export function CountStrip({ counts, offset = 0, activeIndex, label }: {
  counts: number[];
  offset?: number;
  activeIndex?: number;
  label: string;
}) {
  return (
    <div className="distribution-lane">
      <h4>{label}</h4>
      <ul className="distribution-cells" aria-label={label}>
        {counts.map((count, index) => (
          <li key={index} className="distribution-count" data-active={index === activeIndex || undefined}
            aria-label={`${offset + index}: ${count}`}>
            <span>{offset + index}</span><strong>{count}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
