import styles from './HowItWorks.module.css';

const steps = [
  {
    num: '01',
    title: 'Create your workspace',
    description:
      'Sign up and set up your workspace in minutes. Invite your team, configure your preferences, and you\'re ready to go.'
  },
  {
    num: '02',
    title: 'Connect your tools',
    description:
      'Link the tools you already use. Our integration library has everything from version control to design and communication.'
  },
  {
    num: '03',
    title: 'Ship with confidence',
    description:
      'Use Horizon\'s powerful workflow engine to automate deployments, run tests, and get your product in front of users fast.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.label}>How it works</div>
          <h2 className={styles.title}>From idea to production in three steps</h2>
          <p className={styles.subtitle}>
            We\'ve stripped out the complexity so you can focus on what matters:
            building great products.
          </p>
          <a href="#pricing" className={styles.btn}>Get started free →</a>
        </div>
        <div className={styles.right}>
          {steps.map((step, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.stepNum}>{step.num}</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
              {i < steps.length - 1 && <div className={styles.connector}></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
