import styles from './About.module.css'

const STATS = [
  { num: '5.0',  unit: '★',         label: 'Google Rating' },
  { num: '10+',  unit: 'YRS',       label: 'Experience in Miami' },
  { num: '3M',   unit: 'CERTIFIED', label: 'Premium Materials' },
  { num: '100%', unit: 'BACKED',    label: 'Satisfaction Guaranteed' },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>

      <div className={styles.inner}>

        {/* Left — Visual block */}
        <div className={styles.visualCol}>
          <div className={styles.logoBlock}>
            <span className={styles.logoBig}>IWS</span>
            <span className={styles.logoSub}>It's a Wrap<br />&amp; Printing</span>
          </div>
          <div className={styles.stampBlock}>
            <span className={styles.stampLine}>EST.</span>
            <span className={styles.stampYear}>MIAMI</span>
            <span className={styles.stampLine}>FL · 33177</span>
          </div>
        </div>

        {/* Right — Content */}
        <div className={styles.contentCol}>

          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            About Us
          </span>

          <h2 className={styles.sectionTitle}>
            Miami's Premier<br />
            <span className={styles.gold}>Wrap Studio.</span>
          </h2>

          <div className={styles.body}>
            <p>
              It's a Wrap &amp; Printing was founded with a single mission — to deliver the highest quality vehicle wraps and custom printing in South Florida. Based in Miami, we serve clients across the entire Miami-Dade area and beyond.
            </p>
            <p>
              Led by <strong>Hansy and Suzy</strong>, our team combines years of hands-on experience with a genuine passion for the craft. Every wrap we install, every banner we print, every fleet we brand — it's treated like our own.
            </p>
            <p>
              We work exclusively with <strong>3M certified materials</strong>, ensuring your investment lasts and looks incredible for years. From exotic supercars to full commercial fleets, no project is too big or too small.
            </p>
          </div>

          {/* Stats row */}
          <div className={styles.stats}>
            {STATS.map((s, i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statUnit}>{s.unit}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className={styles.cta}>
            Work With Us →
          </a>

        </div>
      </div>

    </section>
  )
}
