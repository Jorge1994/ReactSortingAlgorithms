import { lazy, Suspense, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { algorithmRegistry, type AlgorithmKey } from '../algorithms/registry';
import { useSortingAnimation } from '../hooks/useSortingAnimation';
import { ModernHeader } from './ModernHeader';
import { ArrayVisualizer } from './ArrayVisualizer';
import { CountingSortVisualizer } from './CountingSortVisualizer';
import { RadixSortVisualizer } from './RadixSortVisualizer';
import { BucketSortVisualizer } from './BucketSortVisualizer';
import { CombinedControls } from './CombinedControls';
import { Footer } from './Footer';
import { NotFoundPage } from './NotFoundPage';

const ImplementationSection = lazy(() => import('./ImplementationSection'));

const specializedVisualizers: Partial<Record<AlgorithmKey, typeof ArrayVisualizer>> = {
  'counting-sort': CountingSortVisualizer,
  'radix-sort': RadixSortVisualizer,
  'bucket-sort': BucketSortVisualizer,
};

export default function VisualizerPage() {
  const { algorithm } = useParams<{ algorithm: string }>();
  if (!algorithm || !Object.hasOwn(algorithmRegistry, algorithm)) return <NotFoundPage algorithm />;
  return <AlgorithmVisualization algorithm={algorithm as AlgorithmKey} />;
}

function AlgorithmVisualization({ algorithm: currentAlgorithm }: { algorithm: AlgorithmKey }) {
  const Visualizer = specializedVisualizers[currentAlgorithm] ?? ArrayVisualizer;
  const navigate = useNavigate();
  const [showImplementations, setShowImplementations] = useState(false);

  const {
    array,
    displayArray,
    steps,
    currentStep,
    isPlaying,
    isCompleted,
    animationSpeed,
    generateNewArray,
    playAnimation,
    pauseAnimation,
    nextStep,
    prevStep,
    reset,
    setAnimationSpeed,
    canPlayNext,
    canPlayPrev,
    arraySize,
    sizeOptions,
    changeArraySize
  } = useSortingAnimation(currentAlgorithm);

  const handleAlgorithmChange = (algorithmKey: AlgorithmKey) => {
    if (algorithmKey === currentAlgorithm) reset();
    navigate(`/visualize/${algorithmKey}`);
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <ModernHeader
        currentAlgorithm={currentAlgorithm}
        onAlgorithmChange={handleAlgorithmChange}
      />

      <main className="w-full px-2 py-4 space-y-4">
        {/* Combined Controls - Array and Animation */}
        <section className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg">
            <CombinedControls
              onGenerateArray={generateNewArray}
              arraySize={arraySize}
              onArraySizeChange={changeArraySize}
              minSize={sizeOptions.minSize}
              maxSize={sizeOptions.maxSize}
              allowedSizes={sizeOptions.allowedSizes}
              onPlay={playAnimation}
              onPause={pauseAnimation}
              onNext={nextStep}
              onPrev={prevStep}
              onReset={reset}
              isPlaying={isPlaying}
              isCompleted={isCompleted}
              canPlayNext={canPlayNext}
              canPlayPrev={canPlayPrev}
              animationSpeed={animationSpeed}
              onSpeedChange={setAnimationSpeed}
            />
        </section>

        <section className="w-full">
          <Visualizer
            initialArray={array}
            displayArray={displayArray}
            steps={steps}
            currentStep={currentStep}
            animationSpeed={animationSpeed}
          />
        </section>

        <details
          className="mx-4 mt-12 max-w-4xl rounded-lg border border-slate-700 bg-slate-800"
          onToggle={event => setShowImplementations(event.currentTarget.open)}
        >
          <summary className="cursor-pointer px-6 py-4 text-xl font-semibold text-slate-100">Implementations</summary>
          {showImplementations && (
            <Suspense fallback={<p role="status" className="px-6 pb-4 text-slate-300">Loading implementations…</p>}>
              <ImplementationSection key={currentAlgorithm} currentAlgorithm={currentAlgorithm} />
            </Suspense>
          )}
        </details>
      </main>

      <Footer />
    </div>
  );
}
