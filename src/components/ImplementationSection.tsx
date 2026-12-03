import { memo, useEffect, useState } from 'react';
import { CodeTabs } from './CodeTabs';
import { getImplementations } from '../data/implementationsRegistry';
import { getActiveImplementations, type AlgorithmImplementation } from '../types/implementations';
import type { AlgorithmKey } from '../algorithms/registry';

const ImplementationSection = memo(function ImplementationSection({
  currentAlgorithm,
}: {
  currentAlgorithm: AlgorithmKey;
}) {
  const [examples, setExamples] = useState<AlgorithmImplementation[]>();
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    getImplementations(currentAlgorithm)
      .then(implementations => {
        if (active) setExamples(getActiveImplementations(implementations));
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => { active = false; };
  }, [currentAlgorithm]);

  if (loadError) {
    return <p role="status" className="px-6 pb-4 text-amber-200">Could not load the implementations.</p>;
  }
  if (!examples) {
    return <p role="status" className="px-6 pb-4 text-slate-300">Loading implementations…</p>;
  }
  return <CodeTabs examples={examples} />;
});

export default ImplementationSection;
