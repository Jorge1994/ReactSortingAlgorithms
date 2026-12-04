import { useEffect, useRef, useState, type CSSProperties } from 'react';

const initialOrder = [4, 8, 1, 6, 2, 9, 3, 7, 5, 10];
const arrangements = [
  [1, 8, 4, 6, 2, 9, 3, 7, 5, 10],
  [1, 2, 4, 6, 8, 9, 3, 7, 5, 10],
  [1, 2, 3, 4, 8, 9, 6, 7, 5, 10],
  [1, 2, 3, 4, 5, 6, 9, 7, 8, 10],
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
];

const bars = initialOrder.map((height, index) => {
  const shifts = Object.fromEntries(arrangements.map((order, step) => [
    '--shift-' + (step + 1), (order.indexOf(height) - index) * 100 + '%',
  ]));
  return {
    height,
    style: { ...shifts, '--bar-height': 14 + height * 7.4 + '%', '--bar-tint': height * 8 + '%' } as CSSProperties,
  };
});

export function SortingIllustration() {
  const figure = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = figure.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={figure} className="hero-figure panel" data-playing={visible} aria-hidden="true">
      <div className="figure-bars">
        {bars.map(bar => (
          <div className="figure-lane" key={bar.height} style={bar.style}>
            <div className="figure-bar" />
          </div>
        ))}
      </div>
    </div>
  );
}
