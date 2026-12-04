import { Link } from 'react-router-dom';
import { algorithmNames, type AlgorithmKey } from '../algorithms/catalogue';
import { SortingIllustration } from './SortingIllustration';

const families: { title: string; algorithms: AlgorithmKey[] }[] = [
  { title: 'Adjacent exchanges', algorithms: ['bubble-sort', 'cocktail-sort', 'odd-even-sort', 'gnome-sort'] },
  { title: 'Insertion and placement', algorithms: ['insertion-sort', 'selection-sort', 'heap-sort', 'cycle-sort'] },
  { title: 'Partition and merge', algorithms: ['quick-sort', 'merge-sort', 'introsort', 'tim-sort'] },
  { title: 'Distribution sorts', algorithms: ['counting-sort', 'radix-sort', 'bucket-sort'] },
  { title: 'Gaps and networks', algorithms: ['shell-sort', 'comb-sort', 'bitonic-sort'] },
  { title: 'Unconventional sorts', algorithms: ['pancake-sort', 'stooge-sort', 'bogo-sort'] },
];

export function LandingPage() {
  return (
    <main>
      <section className="page-width home-hero">
        <div>
          <p className="eyebrow">Interactive algorithm reference</p>
          <h1 className="display-title">Sorting<br className="hero-break" /> algorithms</h1>
          <p className="page-lede">Follow each comparison, swap and write. Study how 21 algorithms work, then compare their time and memory costs.</p>
          <div className="hero-actions">
            <a className="ui-button ui-primary" href="#catalogue">Explore algorithms</a>
            <Link className="ui-button" to="/visualize/bubble-sort">Open visualizer</Link>
          </div>
        </div>

        <SortingIllustration />
      </section>

      <section id="catalogue" className="catalogue">
        <div className="page-width">
          <div className="section-heading">
            <h2>Algorithm catalogue</h2>
            <Link className="text-link" to="/comparison">Compare all algorithms <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="catalogue-grid">
            {families.map(family => (
              <section key={family.title} className="catalogue-group panel">
                <h3>{family.title}</h3>
                <ul>
                  {family.algorithms.map(key => {
                    const name = algorithmNames[key];
                    return (
                      <li key={key} className="catalogue-row">
                        <Link className="catalogue-name" to={`/visualize/${key}`} aria-label={`Visualize ${name}`}>{name}</Link>
                        <Link className="ui-button catalogue-theory" to={`/algorithm/${key}`} aria-label={`Learn more about ${name}`}>Theory</Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
