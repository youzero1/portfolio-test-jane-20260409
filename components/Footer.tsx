import styles from './Footer.module.css';

const links = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'Status'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Resources: ['Documentation', 'API Reference', 'Community', 'Tutorials', 'Support'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security']
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <span className={styles.logoIcon}>◈</span>
              Horizon
            </a>
            <p className={styles.tagline}>
              The platform that helps product teams build, ship, and scale with confidence.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="Twitter">𝕏</a>
              <a href="#" className={styles.social} aria-label="GitHub">⌥</a>
              <a href="#" className={styles.social} aria-label="LinkedIn">in</a>
            </div>
          </div>
          <div className={styles.linksGrid}>
            {Object.entries(links).map(([category, items]) => (
              <div key={category} className={styles.linkGroup}>
                <div className={styles.groupTitle}>{category}</div>
                <ul className={styles.groupLinks}>
                  {items.map((item) => (
                    <li key={item}>
                      <a href="#">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Horizon Technologies, Inc. All rights reserved.
          </p>
          <p className={styles.made}>Made with ♥ for builders everywhere</p>
        </div>
      </div>
    </footer>
  );
}
