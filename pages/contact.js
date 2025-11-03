import Layout from '../components/Layout';

export default function Contact() {
  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Contact</h1>
          <p>Tell us about your goals. We?ll respond within one business day.</p>
          <div className="grid two">
            <form className="card form" action="mailto:hello@sparklinedigital.co" method="post" encType="text/plain">
              <label>
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" required />
              </label>
              <label>
                <span>Email</span>
                <input name="email" type="email" placeholder="you@company.com" required />
              </label>
              <label>
                <span>Company</span>
                <input name="company" type="text" placeholder="Company Inc." />
              </label>
              <label>
                <span>What do you want to achieve?</span>
                <textarea name="message" rows={6} placeholder="e.g., increase qualified demos by 30% in 90 days" />
              </label>
              <button className="btn btn-primary" type="submit">Send</button>
            </form>
            <div className="card">
              <h3>Prefer email?</h3>
              <p>
                Shoot us a note at{' '}
                <a href="mailto:hello@sparklinedigital.co">hello@sparklinedigital.co</a>
                {' '}with a few lines about your goals and timeline.
              </p>
              <h3>What to include</h3>
              <ul>
                <li>Your product and ICP</li>
                <li>Current channels and monthly spend</li>
                <li>North-star metrics and constraints</li>
                <li>Decision timeline</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
