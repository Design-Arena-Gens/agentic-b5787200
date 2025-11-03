import Link from 'next/link';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden>?</span>
          <span className="brand-name">Sparkline Digital</span>
        </Link>
        <nav className="nav">
          <Link href="/services">Services</Link>
          <Link href="/planning">Planning</Link>
          <Link href="/ideas">Ideas</Link>
          <Link href="/contact" className="btn btn-primary">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
