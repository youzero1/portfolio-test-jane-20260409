import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for solo builders and small side projects.',
    features: [
      '3 projects',
      'Up to 5 team members',
      '10GB storage',
      'Basic analytics',
      'Community support'
    ],
    cta: 'Start for free',
    highlight: false
  },
  {
    name: 'Pro',
    price: '$49',
    period: 'per seat / mo',
    description: 'For growing teams that need power and flexibility.',
    features: [
      'Unlimited projects',
      'Unlimited team members',
      '100GB storage',
      'Advanced analytics',
      'Priority support',
      'Custom integrations',
      'Audit logs'
    ],
    cta: 'Start Pro trial',
    highlight: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    description: 'For large organizations with advanced security needs.',
    features: [
      'Everything in Pro',
      'SSO & SAML',
      'SLA guarantee',
      'Dedicated success manager',
      'Custom contracts',
      'On-prem deployment'
    ],
    cta: 'Contact sales',
    highlight: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.label}>Pricing</div>
          <h2 className={styles.title}>Simple, transparent pricing</h2>
          <p className={styles.subtitle}>
            No hidden fees. No surprises. Start free and scale as you grow.
          </p>
        </div>
        <div className={styles.grid}>
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`${styles.card} ${plan.highlight ? styles.highlighted : ''}`}
            >
              {plan.highlight && (
                <div className={styles.badge}>Most Popular</div>
              )}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>
              <p className={styles.planDesc}>{plan.description}</p>
              <ul className={styles.features}>
                {plan.features.map((f, j) => (
                  <li key={j} className={styles.feature}>
                    <span className={styles.check}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`${styles.btn} ${plan.highlight ? styles.btnPrimary : styles.btnOutline}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
