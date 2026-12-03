const legendItems = [
  { state: 'compare', label: 'Compare' },
  { state: 'swap', label: 'Swap' },
  { state: 'move', label: 'Write' },
  { state: 'highlight', label: 'Inspect' },
  { state: 'temp-sorted', label: 'Sorted section' },
  { state: 'set-sorted', label: 'Final position' },
  { state: 'idle', label: 'Unsorted' },
];

export function ColorLegend() {
  return (
    <ul className="sorting-legend flex flex-wrap justify-center gap-x-4 gap-y-2 px-2 py-2 text-xs" aria-label="Bar colors">
      {legendItems.map(({ state, label }) => (
        <li key={state} className="inline-flex items-center gap-1.5" data-state={state}>
          <i aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}
