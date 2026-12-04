export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-width site-footer-inner">
        <span><strong>SortViz</strong><span className="footer-detail"> · An interactive reference for sorting algorithms</span></span>
        <small className="footer-credit">© <time dateTime={String(year)}>{year}</time> Paulo J.S. Ferreira</small>
      </div>
    </footer>
  );
}
