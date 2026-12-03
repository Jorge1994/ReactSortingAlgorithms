import { useState, useEffect, useMemo } from 'react';
import { getAlgorithm, type AlgorithmKey } from '../algorithms/registry';
import { getVisualizationOptions, normalizeArraySize } from '../algorithms/visualizationOptions';
import { generateRandomArray, generateNearlySortedArray, generateReverseSortedArray } from '../utils/arrayGenerator';
import { compactSortingSteps } from '../utils/arrayHistory';
import type { SortStepDetails } from '../types';

const emptySteps: SortStepDetails[] = [];

export interface UseSortingAnimationReturn {
  // State
  array: number[];
  steps: SortStepDetails[];
  currentStep: number;
  isPlaying: boolean;
  isCompleted: boolean;
  animationSpeed: number;
  displayArray: number[];
  arraySize: number;
  sizeOptions: ReturnType<typeof getVisualizationOptions>;
  
  // Actions
  generateNewArray: (type?: 'random' | 'nearly-sorted' | 'reverse') => void;
  playAnimation: () => void;
  pauseAnimation: () => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
  setAnimationSpeed: (speed: number) => void;
  changeArraySize: (size: number) => void;
  
  // Computed values
  canPlayNext: boolean;
  canPlayPrev: boolean;
}

export function useSortingAnimation(currentAlgorithm: AlgorithmKey): UseSortingAnimationReturn {
  const sizeOptions = getVisualizationOptions(currentAlgorithm);
  const { defaultSize, minValue, maxValue } = sizeOptions;
  const [array, setArray] = useState<number[]>(() => {
    return generateRandomArray(defaultSize, minValue, maxValue);
  });
  const arraySize = array.length;
  const [previousAlgorithm, setPreviousAlgorithm] = useState<AlgorithmKey>(currentAlgorithm);
  const [run, setRun] = useState<ReturnType<typeof compactSortingSteps>>();
  const steps = run?.steps ?? emptySteps;
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(500);
  const isCompleted = steps.length > 0 && currentStep === steps.length - 1;

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying && steps.length > 0 && currentStep < steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
        if (currentStep + 1 === steps.length - 1) setIsPlaying(false);
      }, animationSpeed);
      return () => clearTimeout(timer);
    }
  }, [isPlaying, currentStep, steps.length, animationSpeed]);

  const generateNewArray = (type: 'random' | 'nearly-sorted' | 'reverse' = 'random') => {
    let newArray: number[];
    
    switch (type) {
      case 'nearly-sorted':
        newArray = generateNearlySortedArray(arraySize, maxValue, minValue);
        break;
      case 'reverse':
        newArray = generateReverseSortedArray(arraySize, maxValue, minValue);
        break;
      default:
        newArray = generateRandomArray(arraySize, minValue, maxValue);
    }
    
    setArray(newArray);
    reset();
  };

  const createRun = () => {
    const newRun = compactSortingSteps(emit => getAlgorithm(currentAlgorithm).record(array, emit));
    setRun(newRun);
    setCurrentStep(0);
    return newRun;
  };

  const playAnimation = () => {
    const activeRun = run ?? createRun();
    if (isCompleted) setCurrentStep(0);
    setIsPlaying(activeRun.steps.length > 1);
  };
  const pauseAnimation = () => setIsPlaying(false);
  
  const nextStep = () => {
    if (!run) createRun();
    else if (!isCompleted) setCurrentStep(currentStep + 1);
    setIsPlaying(false);
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setIsPlaying(false);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setRun(undefined);
    setIsPlaying(false);
  };

  const changeArraySize = (size: number) => {
    setArray(generateRandomArray(normalizeArraySize(size, sizeOptions), minValue, maxValue));
    reset();
  };

  // Reset the run before committing a different algorithm, including browser history navigation.
  if (currentAlgorithm !== previousAlgorithm) {
    setPreviousAlgorithm(currentAlgorithm);
    const previousOptions = getVisualizationOptions(previousAlgorithm);
    const nextSize = normalizeArraySize(arraySize, sizeOptions);
    if (nextSize !== arraySize || minValue !== previousOptions.minValue || maxValue !== previousOptions.maxValue) {
      setArray(generateRandomArray(nextSize, minValue, maxValue));
    }
    reset();
  }

  const displayArray = useMemo(() => run?.readArray(currentStep) ?? array, [run, currentStep, array]);

  return {
    // State
    array,
    steps,
    currentStep,
    isPlaying,
    isCompleted,
    animationSpeed,
    displayArray,
    arraySize,
    sizeOptions,
    
    // Actions
    generateNewArray,
    playAnimation,
    pauseAnimation,
    nextStep,
    prevStep,
    reset,
    setAnimationSpeed,
    changeArraySize,
    
    // Computed values
    canPlayNext: !run || currentStep < steps.length - 1,
    canPlayPrev: currentStep > 0
  };
}
