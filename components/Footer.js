import CTA from './CTA';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <CTA />
      <div className="container footer-bottom">
        <p>? {year} Sparkline Digital ? Growth through creative performance.</p>
        <div className="footer-links">
          <a href="/planning">Planning Framework</a>
          <a href="/ideas">Creative Ideas</a>
          <a href="/contact">Get in touch</a>
        </div>
      </div>
    </footer>
  );
}
