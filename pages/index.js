import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Digital marketing that ships revenue</h1>
            <p>We plan, create, and optimize campaigns that turn attention into measurable growth across SEO, paid media, and content. Fast iterations, bold creative, rigorous analytics.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/contact">Book a strategy call</Link>
              <Link className="btn btn-secondary" href="/services">See our services</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden>
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="orb orb-3" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">What we do brilliantly</h2>
          <div className="grid cards">
            <div className="card">
              <h3>Search that compounds</h3>
              <p>Technical SEO, content engines, and on-page excellence that increase non-paid growth month over month.</p>
            </div>
            <div className="card">
              <h3>Paid media that performs</h3>
              <p>Full-funnel Google, Meta, LinkedIn, and TikTok campaigns with rapid creative experimentation and clear incrementality.</p>
            </div>
            <div className="card">
              <h3>Content that converts</h3>
              <p>Story-led assets and landing pages built for speed, clarity, and persuasion. Designed to test and scale.</p>
            </div>
            <div className="card">
              <h3>Analytics you can trust</h3>
              <p>Clean measurement, marketing mix modeling, and dashboards that align decisions to business outcomes.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
