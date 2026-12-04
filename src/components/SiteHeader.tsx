import { NavLink } from 'react-router-dom';

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-width site-header-inner">
        <NavLink to="/" className="site-brand" aria-label="SortViz home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>SortViz<span className="brand-dot">.</span></span>
        </NavLink>
        <nav className="site-nav" aria-label="Main navigation">
          <NavLink to="/" end>Algorithms</NavLink>
          <NavLink to="/comparison">Comparison</NavLink>
          <NavLink to="/glossary">Glossary</NavLink>
        </nav>
      </div>
    </header>
  );
}
