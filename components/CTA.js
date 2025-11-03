import Link from 'next/link';

export default function CTA() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <h2>Ready to turn attention into revenue?</h2>
        <p>We blend data, creativity, and speed to ship campaigns that scale.</p>
        <div className="cta-actions">
          <Link href="/contact" className="btn btn-primary">Book a strategy call</Link>
          <Link href="/ideas" className="btn btn-secondary">Explore creative ideas</Link>
        </div>
      </div>
    </section>
  );
}
