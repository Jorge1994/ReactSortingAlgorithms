import type { ReactNode } from 'react';
import type { SortStepDetails } from '../types';
import { StatisticsPanel } from './StatisticsPanel';
import { ColorLegend } from './ColorLegend';

interface VisualizerTemplateProps {
  children: ReactNode;
  currentStepData?: SortStepDetails;
  currentStep: number;
  totalSteps: number;
  showColorLegend?: boolean;
  showComparisonsAndSwaps?: boolean;
}

export function VisualizerTemplate({
  children,
  currentStepData,
  currentStep,
  totalSteps,
  showColorLegend = true,
  showComparisonsAndSwaps = true,
}: VisualizerTemplateProps) {
  return (
    <div className="w-full">
      <section className="w-full overflow-hidden">
        {children}
      </section>

      {currentStepData && (
        <div className="px-4 mt-6">
          <StatisticsPanel
            currentStepData={currentStepData}
            currentStep={currentStep}
            totalSteps={totalSteps}
            showComparisonsAndSwaps={showComparisonsAndSwaps}
          />
        </div>
      )}

      {showColorLegend && (
        <div className="px-4 mt-6">
          <ColorLegend />
        </div>
      )}
    </div>
  );
}
