import { Link, useParams } from 'react-router-dom';
import { algorithmInfoRegistry } from '../algorithms/infoRegistry';
import type { AlgorithmKey } from '../algorithms/registry';
import { NotFoundPage } from './NotFoundPage';

function Description({ value }: { value: string }) {
  return <p className="reference-copy">{value.split(/\*\*(.*?)\*\*/).map((part, index) =>
    index % 2 ? <strong key={index}>{part}</strong> : part
  )}</p>;
}

export function AlgorithmDetailsPage() {
  const { algorithm } = useParams<{ algorithm: string }>();
  if (!algorithm || !Object.hasOwn(algorithmInfoRegistry, algorithm)) return <NotFoundPage algorithm />;

  const key = algorithm as AlgorithmKey;
  const info = algorithmInfoRegistry[key];
  const { time, space, justifications } = info.complexity;
  const metrics = [
    { title: 'Time complexity', bounds: time, reasons: justifications.timeComplexity },
    { title: 'Auxiliary space', bounds: space, reasons: justifications.spaceComplexity },
  ];
  const properties = [
    { label: 'Stability', value: info.stable ? 'Stable' : 'Unstable', detail: info.stable
      ? 'Preserves the relative order of equal keys.' : 'May change the relative order of equal keys.' },
    { label: 'Memory usage', value: info.inPlace ? 'In-place' : 'Uses extra memory', detail: info.memoryUsage ?? (info.inPlace
      ? 'Reorders the original array. Auxiliary space includes any recursion stack.' : 'Uses additional buffers or a separate output array.') },
    { label: 'Online processing', value: info.online ? 'Online' : 'Offline', detail: info.online
      ? 'Can process items as they arrive.' : 'Requires the full input before sorting.' },
  ];
  const notes = [
    { title: 'Key characteristics', items: info.keyCharacteristics },
    { title: 'Recommended use cases', items: info.useCases },
    { title: 'Advantages', items: info.advantages },
    { title: 'Limitations', items: info.disadvantages },
  ];

  return (
    <main className="page-width reference-page">
      <header className="page-heading heading-with-action">
        <div>
          <Link className="text-link back-link" to="/">← Algorithm catalogue</Link>
          <h1 className="page-title">{info.name}</h1>
        </div>
        <Link className="ui-button ui-primary" to={`/visualize/${key}`}>Open visualizer</Link>
      </header>

      <section className="overview">
        <h2 className="reference-heading">Overview</h2>
        <Description value={info.description} />
        <dl className="property-grid">
          {properties.map(property => (
            <div className="panel property-card" key={property.label}>
              <dt className="eyebrow">{property.label}</dt>
              <dd><strong>{property.value}</strong><p>{property.detail}</p></dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="reference-grid">
        <section>
          <h2 className="reference-heading">Algorithm Phases</h2>
          <ol className="phase-list">
            {info.phases.map(phase => {
              const separator = phase.indexOf(':');
              const title = phase.slice(0, separator);
              const explanation = phase.slice(separator + 1).trim();
              return <li key={title}><div><h3>{title}</h3><p>{explanation}</p></div></li>;
            })}
          </ol>
        </section>

        <section>
          <h2 className="reference-heading">Complexity analysis</h2>
          <div className="metric-list">
            {metrics.map(metric => (
              <section className="panel metric-card" key={metric.title}>
                <h3>{metric.title}</h3>
                <dl>
                  {(['best', 'average', 'worst'] as const).map(scenario => (
                    <div className="metric-row" key={scenario}>
                      <dt>{scenario} case</dt>
                      <dd><code>{metric.bounds[scenario]}</code><p>{metric.reasons[scenario]}</p></dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </section>
      </div>

      <div className="notes-grid">
        {notes.map(note => (
          <section className="panel note-card" key={note.title}>
            <h2>{note.title}</h2>
            <ul>{note.items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
      </div>
    </main>
  );
}
