import Layout from '../components/Layout';

const ideas = [
  {
    title: 'Interactive Value Calculator',
    how: 'Build a 60-second calculator that quantifies ROI in the prospect?s context. Pipe results into a personalized follow-up sequence.',
    bestFor: 'High-ACV B2B, fintech, logistics, BPO'
  },
  {
    title: 'UGC Challenge with Micro-Influencer Swarm',
    how: 'Seed challenge kits to 50?200 micro-creators with a shared sound/template. Incentivize with revenue share and leaderboard prizes.',
    bestFor: 'Consumer brands, marketplaces, apps'
  },
  {
    title: 'AR Try-On / Filter Funnel',
    how: 'Use lightweight AR effects to let users ?try? your product, then retarget viewers with creator-led demo ads.',
    bestFor: 'Beauty, apparel, home decor'
  },
  {
    title: 'Live Shopping Sprint',
    how: 'Weekly live streams with limited drops and on-screen CTAs. Repurpose into dozens of short ads within 24 hours.',
    bestFor: 'DTC, retail, hobbyist niches'
  },
  {
    title: 'Hyperlocal Guerilla + OOH',
    how: 'Geo-fence competitor hotspots with mobile OOH and street-level activations. Capture content for PR and social proof.',
    bestFor: 'Food, fitness, mobility, local services'
  },
  {
    title: 'Zero-Party Data Play',
    how: 'Quiz + email journey that unlocks a tailored plan, then dynamically personalizes landing pages based on declared preferences.',
    bestFor: 'B2C subscriptions, B2B services'
  },
  {
    title: 'Thought-Leadership Carousel Series',
    how: 'Weekly LinkedIn carousel essays + Loom breakdowns. Promote top performers with dark ads to ICP lookalikes.',
    bestFor: 'B2B SaaS, agencies, consultancies'
  },
  {
    title: 'Surprise-and-Delight DM',
    how: 'Small-scale gifting to vocal prospects/customers with handwritten notes. Turn into narrative ads with permission.',
    bestFor: 'Enterprise pipeline acceleration, community-led brands'
  },
  {
    title: 'Moment Hijack Kit',
    how: 'Rapid-response creative toolkit to jump on cultural/industry moments within 24 hours. Prepared templates + approvals.',
    bestFor: 'Social-first brands, challenger brands'
  },
];

export default function Ideas() {
  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Creative Ideas That Actually Perform</h1>
          <p>Steal these concepts and adapt them to your brand. Each is built for speed, learning, and scale.</p>
          <div className="grid cards">
            {ideas.map((idea) => (
              <article className="card" key={idea.title}>
                <h3>{idea.title}</h3>
                <p><strong>How it works:</strong> {idea.how}</p>
                <p><strong>Best for:</strong> {idea.bestFor}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
