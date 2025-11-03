import Layout from '../components/Layout';

export default function Planning() {
  const steps = [
    { title: 'Discovery & Objectives', copy: 'Clarify business model, constraints, and the outcomes that matter. Define the growth equation and the role of marketing.' },
    { title: 'Audience & Insight', copy: 'Segment customers by jobs-to-be-done. Map pains, triggers, and media habits to identify signal-rich opportunities.' },
    { title: 'Positioning & Offer', copy: 'Craft sharp, specific value propositions and compelling proof. Build irresistible, testable offers for each segment.' },
    { title: 'Channel Strategy', copy: 'Select a minimum lovable channel mix. Prioritize for velocity, cost of learning, and compounding effects.' },
    { title: 'Creative System', copy: 'Define concept territories, hooks, and message angles. Produce modular assets to test weekly.' },
    { title: 'Measurement Plan', copy: 'Design events, conversions, and incrementality tests. Establish a single source of performance truth.' },
    { title: 'Roadmap & Resourcing', copy: 'Quarterly roadmap with weekly sprints. Assign owners, budgets, and timelines.' },
    { title: 'Ops & Rituals', copy: 'Operate on a tight feedback loop: daily monitoring, weekly tests, monthly strategy resets.' },
  ];

  return (
    <Layout>
      <section className="section">
        <div className="container">
          <h1 className="section-title">Marketing Planning Framework</h1>
          <p>Our battle-tested approach to plan, launch, and scale profitable growth programs.</p>
          <ol className="grid steps">
            {steps.map((s, i) => (
              <li className="card step" key={s.title}>
                <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Layout>
  );
}
