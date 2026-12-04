import { Link } from 'react-router-dom';

export function NotFoundPage({ algorithm = false }: { algorithm?: boolean }) {
  return (
    <main className="page-width error-page">
      <p className="eyebrow">404</p>
      <h1 className="page-title">{algorithm ? 'Algorithm not found' : 'Page not found'}</h1>
      <p className="page-lede">{algorithm ? 'Choose an algorithm from the catalogue.' : 'The address does not match a page on SortViz.'}</p>
      <Link to="/" className="ui-button ui-primary">Browse algorithms <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
