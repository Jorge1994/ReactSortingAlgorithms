import type { SortStepDetails } from '../types';

interface StatisticsPanelProps {
  currentStepData?: SortStepDetails;
  currentStep: number;
  totalSteps: number;
  showComparisonsAndSwaps?: boolean;
}

export function StatisticsPanel({ currentStepData, currentStep, totalSteps, showComparisonsAndSwaps = true }: StatisticsPanelProps) {
  if (!currentStepData || totalSteps === 0) return null;

  return (
    <div className="flex flex-col items-center mb-8 space-y-4">
      {currentStepData.metadata?.stopReason && (
        <p role="status" className="rounded-lg border border-amber-500/50 bg-amber-950/60 px-4 py-3 text-center text-sm text-amber-100">
          {currentStepData.metadata.stopReason}
        </p>
      )}
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between text-sm text-slate-300 mb-2">
          <span>Progress</span>
          <span>{currentStep + 1} / {totalSteps}</span>
        </div>
        <div
          role="progressbar"
          aria-label="Animation progress"
          aria-valuemin={0}
          aria-valuemax={totalSteps}
          aria-valuenow={currentStep + 1}
          className="w-full overflow-hidden rounded-full bg-slate-800"
        >
          <div
            className="h-1.5 rounded-full bg-[#41627c] motion-safe:transition-[width]"
            style={{ width: ((currentStep + 1) / totalSteps) * 100 + '%' }}
          />
        </div>
      </div>

      {showComparisonsAndSwaps && (
        <dl className="flex flex-wrap justify-center gap-3 text-sm text-slate-300">
          <div className="flex min-w-32 justify-between gap-3 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2">
            <dt>Comparisons</dt>
            <dd className="font-semibold tabular-nums text-slate-200">{currentStepData.metadata?.comparisons ?? 0}</dd>
          </div>
          <div className="flex min-w-32 justify-between gap-3 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2">
            <dt>{currentStepData.metadata?.writes === undefined ? 'Swaps' : 'Writes'}</dt>
            <dd className="font-semibold tabular-nums text-slate-200">
              {currentStepData.metadata?.writes ?? currentStepData.metadata?.swaps ?? 0}
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
