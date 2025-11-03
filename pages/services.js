import Layout from '../components/Layout';

export default function Services() {
  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Services</h1>
          <p>Complete growth support across paid, owned, and earned channels. Modular, transparent, accountable.</p>
          <div className="grid cards">
            <div className="card">
              <h3>SEO & Content Engines</h3>
              <ul>
                <li>Technical SEO audits & fixes</li>
                <li>Keyword & intent mapping</li>
                <li>Content calendar & production</li>
                <li>Internal linking architecture</li>
                <li>Programmatic SEO & templates</li>
              </ul>
            </div>
            <div className="card">
              <h3>PPC & Performance</h3>
              <ul>
                <li>Google & YouTube full-funnel</li>
                <li>Meta, LinkedIn, TikTok ads</li>
                <li>Creative testing system</li>
                <li>Conversion rate optimization</li>
                <li>Budget pacing & MMM insights</li>
              </ul>
            </div>
            <div className="card">
              <h3>Lifecycle & Email</h3>
              <ul>
                <li>Segmentation & zero-party data</li>
                <li>Automations & journeys</li>
                <li>Deliverability improvements</li>
                <li>Offer testing & personalization</li>
                <li>Attribution & LTV reporting</li>
              </ul>
            </div>
            <div className="card">
              <h3>Analytics & Enablement</h3>
              <ul>
                <li>GA4 & server-side tagging</li>
                <li>Data layer & event standards</li>
                <li>Dashboarding & ROAS truth set</li>
                <li>Marketing mix modeling (MMM)</li>
                <li>Team training & playbooks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
