import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.blob}></div>
      <div className={styles.container}>
        <h2 className={styles.title}>
          Ready to build something
          <br />
          <span className={styles.accent}>extraordinary?</span>
        </h2>
        <p className={styles.subtitle}>
          Join 12,000+ teams shipping better products with Horizon. No credit card required.
        </p>
        <div className={styles.actions}>
          <a href="#" className={styles.btnPrimary}>Start for free — it\'s on us</a>
          <a href="#" className={styles.btnGhost}>Talk to sales →</a>
        </div>
        <p className={styles.note}>Free forever on Starter. No credit card required.</p>
      </div>
    </section>
  );
}
