import { Link } from 'react-router-dom';

export function NotFoundPage({ algorithm = false }: { algorithm?: boolean }) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-900 px-6 text-slate-100">
      <div className="max-w-md text-center">
        <p className="mb-2 text-sm font-semibold text-orange-300">404</p>
        <h1 className="text-4xl font-bold">{algorithm ? 'Algorithm not found' : 'Page not found'}</h1>
        <p className="mt-4 text-slate-300">
          {algorithm ? 'Choose an algorithm from the catalogue.' : 'The address does not match a page on SortViz.'}
        </p>
        <Link to="/" className="mt-6 inline-block rounded-lg bg-orange-700 px-5 py-3 font-semibold text-white hover:bg-orange-600">
          Browse algorithms
        </Link>
      </div>
    </main>
  );
}
