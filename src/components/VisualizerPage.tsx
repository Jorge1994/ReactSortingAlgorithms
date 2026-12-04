import { lazy, Suspense, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { algorithmNames, type AlgorithmKey } from '../algorithms/catalogue';
import { useSortingAnimation } from '../hooks/useSortingAnimation';
import { ArrayVisualizer } from './ArrayVisualizer';
import { CountingSortVisualizer } from './CountingSortVisualizer';
import { RadixSortVisualizer } from './RadixSortVisualizer';
import { BucketSortVisualizer } from './BucketSortVisualizer';
import { CombinedControls } from './CombinedControls';
import { NotFoundPage } from './NotFoundPage';

const ImplementationSection = lazy(() => import('./ImplementationSection'));

const specializedVisualizers: Partial<Record<AlgorithmKey, typeof ArrayVisualizer>> = {
  'counting-sort': CountingSortVisualizer,
  'radix-sort': RadixSortVisualizer,
  'bucket-sort': BucketSortVisualizer,
};

export default function VisualizerPage() {
  const { algorithm } = useParams<{ algorithm: string }>();
  if (!algorithm || !Object.hasOwn(algorithmNames, algorithm)) return <NotFoundPage algorithm />;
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

  return (
    <main className="page-width workspace">
      <header className="workspace-heading">
        <div>
          <p className="eyebrow">Sorting visualizer</p>
          <h1 className="page-title">{algorithmNames[currentAlgorithm]}</h1>
        </div>
        <div className="workspace-actions">
          <select className="ui-select algorithm-select" aria-label="Select algorithm" value={currentAlgorithm}
            onChange={event => navigate(`/visualize/${event.target.value}`)}>
            {Object.entries(algorithmNames).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
          <Link className="ui-button" to={`/algorithm/${currentAlgorithm}`}>Learn More</Link>
        </div>
      </header>

      <div className="workspace-grid">
        <aside aria-label="Visualization controls">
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
        </aside>

        <div className="workspace-output">
          <Visualizer
            initialArray={array}
            displayArray={displayArray}
            steps={steps}
            currentStep={currentStep}
            animationSpeed={animationSpeed}
          />

          <details
            className="panel implementation-panel"
            onToggle={event => setShowImplementations(event.currentTarget.open)}
          >
            <summary>Implementations</summary>
            {showImplementations && (
              <Suspense fallback={<p role="status" className="p-4 text-slate-300">Loading implementations…</p>}>
                <ImplementationSection key={currentAlgorithm} currentAlgorithm={currentAlgorithm} />
              </Suspense>
            )}
          </details>
        </div>
      </div>
    </main>
  );
}
