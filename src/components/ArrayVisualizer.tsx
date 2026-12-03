import { useEffect, useMemo, useState } from 'react';
import type { SortStepDetails } from '../types';
import { VisualizerTemplate } from './VisualizerTemplate';

const barAppearances: Partial<Record<SortStepDetails['type'], { color: string; glow: string }>> = {
  compare: { color: '#3B82F6', glow: 'shadow-lg shadow-blue-500/40' },
  swap: { color: '#EF4444', glow: 'shadow-lg shadow-red-500/40' },
  move: { color: '#8B5CF6', glow: 'shadow-lg shadow-violet-500/40' },
  'clear-for-merge': { color: '#F97316', glow: 'shadow-lg shadow-orange-500/40' },
  'set-sorted': { color: '#10B981', glow: 'shadow-lg shadow-emerald-500/40' },
  'temp-sorted': { color: '#34D399', glow: 'shadow-lg shadow-emerald-400/40' },
  highlight: { color: '#F59E0B', glow: 'shadow-lg shadow-amber-500/40' },
};

interface ArrayVisualizerProps {
  initialArray: number[];
  displayArray: number[];
  steps: SortStepDetails[];
  currentStep: number;
}

export function ArrayVisualizer({ 
  initialArray,
  displayArray, 
  steps, 
  currentStep,
}: ArrayVisualizerProps) {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  // Get current step data
  const currentStepData = steps.length > 0 && currentStep < steps.length ? steps[currentStep] : undefined;

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate max height based on the INITIAL array (first step) to keep it constant throughout animation
  // This prevents height readjustment when elements appear/disappear during merge sort
  const maxValue = useMemo(() => Math.max(1, ...initialArray), [initialArray]);
  
  const sortedAt = useMemo(() => {
    const firstSortedStep = new Map<number, number>();
    steps.forEach((step, stepIndex) => {
      if (step.type !== 'set-sorted') return;
      for (const index of step.indices) {
        if (!firstSortedStep.has(index)) firstSortedStep.set(index, stepIndex);
      }
    });
    return firstSortedStep;
  }, [steps]);

  const activeIndices = new Set(currentStepData?.indices);
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const baseWidth = Math.max(
    1,
    Math.min(
      isMobile ? 15 : isTablet ? 25 : 40,
      Math.floor((windowWidth - 100) / displayArray.length),
    ),
  );

  return (
    <VisualizerTemplate
      currentStepData={currentStepData}
      currentStep={currentStep}
      totalSteps={steps.length}
    >
      <div className="relative overflow-hidden">
        {/* Array container with proper spacing for labels */}
        <div 
          className="array-container relative w-full flex items-end justify-center px-4 sm:px-6 md:px-8 py-4 pt-8 sm:pt-12 md:pt-16"
          style={{ 
            height: displayArray.length > 75 ? '250px' : displayArray.length > 50 ? '320px' : displayArray.length > 30 ? '380px' : '420px',
            paddingBottom: displayArray.length > 50 ? '10px' : '40px',
            gap: displayArray.length > 80 ? '0.5px' : displayArray.length > 50 ? '1px' : '2px'
          }}
        >
          {displayArray.map((value, index) => {
            const isActive = activeIndices.has(index);
            const state = (sortedAt.get(index) ?? Infinity) <= currentStep
              ? 'set-sorted'
              : isActive ? currentStepData?.type : undefined;
            const appearance = state ? barAppearances[state] : undefined;

            return (
              <div
                key={index}
                className="group relative flex flex-col items-center"
                style={{ 
                  flex: '1 1 0',
                  maxWidth: `${baseWidth}px`,
                  minWidth: '1px'
                }}
              >
                {/* Only render bar if value is not -1 (empty space) */}
                {value !== -1 && (
                  <>
                    {/* Bar */}
                    <div
                      className={`relative rounded-t-xl transition-all duration-500 ease-out ${appearance?.glow ?? ''}`}
                      style={{
                        width: '100%',
                        height: `${(value / maxValue) * (
                          displayArray.length > 75 
                            ? (isMobile ? 160 : isTablet ? 180 : 200)
                            : displayArray.length > 50 
                            ? (isMobile ? 180 : isTablet ? 220 : 240)
                            : displayArray.length > 30 
                            ? (isMobile ? 200 : isTablet ? 260 : 280)
                            : (isMobile ? 220 : isTablet ? 280 : 320)
                        )}px`,
                        backgroundColor: appearance?.color ?? '#94A3B8',
                        minHeight: displayArray.length > 100 ? '4px' : displayArray.length > 75 ? '6px' : displayArray.length > 50 ? '8px' : '12px'
                      }}
                    >
                      {/* Shine effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-white/10 to-transparent rounded-t-xl"></div>
                      
                      {/* Animated pulse effect for active elements */}
                      {isActive && (
                        <div className="absolute inset-0 bg-white/20 rounded-t-xl animate-pulse"></div>
                      )}
                    </div>
                    
                    {/* Value at bottom - only for smaller arrays where it makes sense */}
                    {displayArray.length <= 20 && baseWidth > 8 && (
                      <div className="mt-2 sm:mt-3 px-1 py-1 bg-white rounded-lg border border-slate-200 shadow-sm">
                        <span className="text-xs font-semibold text-slate-700">
                          {value}
                        </span>
                      </div>
                    )}
                    {displayArray.length > 20 && displayArray.length <= 40 && baseWidth > 6 && !isMobile && (
                      <div className="mt-1 sm:mt-2 text-xs text-slate-500 font-medium">
                        {value}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </VisualizerTemplate>
  );
}
