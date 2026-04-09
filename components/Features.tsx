import styles from './Features.module.css';

const features = [
  {
    icon: '⚡',
    title: 'Blazing Fast',
    description:
      'Optimized for performance at every layer. Ship experiences that load instantly and run smoothly on any device.'
  },
  {
    icon: '🔒',
    title: 'Secure by Default',
    description:
      'Enterprise-grade security built in from day one. Your data is encrypted at rest and in transit, always.'
  },
  {
    icon: '🤝',
    title: 'Real-time Collaboration',
    description:
      'Work together seamlessly. Multiple team members can edit, comment, and ship in real time without conflicts.'
  },
  {
    icon: '📊',
    title: 'Deep Analytics',
    description:
      'Understand your users like never before. Track every metric that matters with beautiful, actionable dashboards.'
  },
  {
    icon: '🔌',
    title: 'Integrations',
    description:
      'Connect to 200+ tools you already use. Slack, GitHub, Figma, Jira — everything works together effortlessly.'
  },
  {
    icon: '🌍',
    title: 'Global Scale',
    description:
      'Deploy to 30+ regions worldwide. Your product stays fast and reliable no matter where your users are.'
  }
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.label}>Features</div>
          <h2 className={styles.title}>Everything you need to ship</h2>
          <p className={styles.subtitle}>
            Horizon bundles all the tools modern product teams need into one
            beautifully integrated platform.
          </p>
        </div>
        <div className={styles.grid}>
          {features.map((f, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.iconWrap}>
                <span className={styles.icon}>{f.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
