import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
        <div className={styles.grid}></div>
      </div>
      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot}></span>
          Now in public beta — try it free
        </div>
        <h1 className={styles.heading}>
          Build products your
          <br />
          <span className={styles.gradient}>users will love</span>
        </h1>
        <p className={styles.subheading}>
          Horizon helps product teams ship faster, collaborate smarter, and
          deliver experiences that delight customers at every touchpoint.
        </p>
        <div className={styles.actions}>
          <a href="#pricing" className={styles.btnPrimary}>
            Start for free
            <span className={styles.arrow}>→</span>
          </a>
          <a href="#how-it-works" className={styles.btnSecondary}>
            <span className={styles.playIcon}>▶</span>
            See how it works
          </a>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>12K+</span>
            <span className={styles.statLabel}>Teams</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.stat}>
            <span className={styles.statNum}>98%</span>
            <span className={styles.statLabel}>Satisfaction</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.stat}>
            <span className={styles.statNum}>4.9★</span>
            <span className={styles.statLabel}>Rating</span>
          </div>
        </div>
        <div className={styles.heroCard}>
          <div className={styles.cardHeader}>
            <div className={styles.dots}>
              <span></span><span></span><span></span>
            </div>
            <span className={styles.cardTitle}>dashboard.horizon.io</span>
          </div>
          <div className={styles.cardBody}>
            <div className={styles.sidebar}>
              <div className={styles.sideItem + ' ' + styles.active}>◈ Overview</div>
              <div className={styles.sideItem}>📊 Analytics</div>
              <div className={styles.sideItem}>🚀 Projects</div>
              <div className={styles.sideItem}>👥 Team</div>
              <div className={styles.sideItem}>⚙️ Settings</div>
            </div>
            <div className={styles.mainContent}>
              <div className={styles.cardRow}>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardLabel}>Revenue</div>
                  <div className={styles.miniCardValue}>$84,230</div>
                  <div className={styles.miniCardChange + ' ' + styles.up}>+12.4%</div>
                </div>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardLabel}>Users</div>
                  <div className={styles.miniCardValue}>24,891</div>
                  <div className={styles.miniCardChange + ' ' + styles.up}>+8.1%</div>
                </div>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardLabel}>Churn</div>
                  <div className={styles.miniCardValue}>1.2%</div>
                  <div className={styles.miniCardChange + ' ' + styles.down}>-0.3%</div>
                </div>
              </div>
              <div className={styles.chartArea}>
                <div className={styles.chartBar} style={{ height: '40%' }}></div>
                <div className={styles.chartBar} style={{ height: '65%' }}></div>
                <div className={styles.chartBar} style={{ height: '50%' }}></div>
                <div className={styles.chartBar} style={{ height: '80%' }}></div>
                <div className={styles.chartBar} style={{ height: '60%' }}></div>
                <div className={styles.chartBar} style={{ height: '90%' }}></div>
                <div className={styles.chartBar} style={{ height: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
