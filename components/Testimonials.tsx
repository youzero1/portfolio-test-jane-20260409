import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote:
      'Horizon completely transformed how our team ships. We\'ve cut our release cycle from two weeks to two days. It\'s genuinely the best investment we\'ve made.',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Luminary AI',
    avatar: 'SC'
  },
  {
    quote:
      'The analytics alone are worth it. We finally understand what our users are actually doing, and the insights have driven a 40% improvement in retention.',
    name: 'Marcus Johnson',
    role: 'Head of Product',
    company: 'Nexus Health',
    avatar: 'MJ'
  },
  {
    quote:
      'I was skeptical at first, but Horizon\'s collaboration features are genuinely magic. Our distributed team feels more in sync than ever.',
    name: 'Priya Patel',
    role: 'VP Engineering',
    company: 'FinFlow',
    avatar: 'PP'
  },
  {
    quote:
      'Setup took 20 minutes and we were shipping better products by end of day. The integrations with our existing stack worked out of the box.',
    name: 'Alex Rivera',
    role: 'Co-Founder',
    company: 'ShipHQ',
    avatar: 'AR'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.label}>Testimonials</div>
          <h2 className={styles.title}>Loved by product teams</h2>
          <p className={styles.subtitle}>
            Join thousands of companies building better products with Horizon.
          </p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.quote}>&ldquo;{t.quote}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div className={styles.authorInfo}>
                  <div className={styles.authorName}>{t.name}</div>
                  <div className={styles.authorRole}>
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
