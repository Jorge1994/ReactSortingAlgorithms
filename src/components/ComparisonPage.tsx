import { Link } from 'react-router-dom';
import { algorithmInfoRegistry } from '../algorithms/infoRegistry';

const cases = ['best', 'average', 'worst'] as const;
const metrics = [
  { key: 'time', name: 'Time complexity' },
  { key: 'space', name: 'Auxiliary space' },
] as const;
const properties = [
  { key: 'inPlace', name: 'In-place' },
  { key: 'stable', name: 'Stable' },
  { key: 'adaptive', name: 'Adaptive' },
  { key: 'online', name: 'Online' },
] as const;
const notation = [
  ['n', 'Number of elements.'],
  ['d', 'Number of digits in the largest Radix Sort key. With fixed d and base, time is linear in n.'],
  ['k', 'Full integer range for Counting Sort, or number of buckets for Bucket Sort.'],
  ['b', 'Radix Sort base. Decimal digits use base 10.'],
] as const;

export function ComparisonPage() {
  const algorithms = Object.entries(algorithmInfoRegistry);

  return (
    <main className="page-width reference-page">
      <header className="page-heading">
        <h1 className="page-title">Algorithm Comparison</h1>
        <p className="page-lede">Compare time bounds, auxiliary space and ordering properties across all {algorithms.length} algorithms.</p>
      </header>

      <p className="comparison-hint">Scroll the table sideways to see every column.</p>
      <div className="panel comparison-panel">
        <div className="comparison-scroll" role="region" aria-label="Algorithm comparison table" tabIndex={0}>
          <table className="comparison-table">
            <colgroup><col /></colgroup>
            <colgroup span={3} />
            <colgroup span={3} />
            <colgroup span={4} />
            <thead>
              <tr>
                <th scope="col" rowSpan={2} className="comparison-algorithm">Algorithm</th>
                {metrics.map((metric, index) => (
                  <th scope="colgroup" colSpan={cases.length} key={metric.key}
                    className={index === 0 ? 'comparison-time' : 'comparison-space comparison-divider'}>{metric.name}</th>
                ))}
                <th scope="colgroup" colSpan={properties.length} className="comparison-properties comparison-divider">Properties</th>
              </tr>
              <tr>
                {metrics.flatMap((metric, group) =>
                  cases.map((scenario, index) => (
                    <th scope="col" key={metric.key + scenario}
                      className={group === 1 && index === 0 ? 'comparison-divider' : undefined}>{scenario}</th>
                  )))}
                {properties.map((property, index) => (
                  <th scope="col" key={property.key} className={index === 0 ? 'comparison-divider' : undefined}>{property.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {algorithms.map(([key, info]) => (
                <tr key={key}>
                  <th scope="row" className="comparison-algorithm"><Link to={`/algorithm/${key}`}>{info.name}</Link></th>
                  {metrics.flatMap((metric, group) => cases.map((scenario, index) => (
                    <td key={metric.key + scenario} className={group === 1 && index === 0 ? 'comparison-divider' : undefined}>
                      <code>{info.complexity[metric.key][scenario]}</code>
                    </td>
                  )))}
                  {properties.map((property, index) => (
                    <td key={property.key} className={index === 0 ? 'comparison-divider' : undefined}>
                      <span className="property-value" data-value={info[property.key] ? 'yes' : 'no'}>{info[property.key] ? 'Yes' : 'No'}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <section className="panel note-card comparison-notation">
        <h2>Notation</h2>
        <dl>
          {notation.map(([symbol, meaning]) => (
            <div key={symbol}><dt><code>{symbol}</code></dt><dd>{meaning}</dd></div>
          ))}
        </dl>
      </section>
    </main>
  );
}
