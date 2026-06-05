import styles from './About.module.css'
import { useLang } from '../../contexts/LangContext'
import { t } from '../../i18n/translations'

export default function About() {
  const { lang } = useLang()
  const tx = t[lang].about

  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.visualCol}>
          <div className={styles.logoBlock}>
            <span className={styles.logoBig}>IWS</span>
            <span className={styles.logoSub}>
              {tx.logoSub.split('\n').map((l, i) => <span key={i}>{l}{i === 0 && <br />}</span>)}
            </span>
          </div>
          <div className={styles.stampBlock}>
            <span className={styles.stampLine}>EST.</span>
            <span className={styles.stampYear}>{tx.stampYear}</span>
            <span className={styles.stampLine}>FL · 33177</span>
          </div>
        </div>

        <div className={styles.contentCol}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            {tx.tag}
          </span>
          <h2 className={styles.sectionTitle}>
            {tx.title[0]}<br />
            <span className={styles.gold}>{tx.title[1]}</span>
          </h2>

          <div className={styles.body}>
            {tx.body.map((para, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </div>

          <div className={styles.stats}>
            {tx.stats.map((s, i) => (
              <div key={i} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statUnit}>{s.unit}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className={styles.cta}>{tx.cta}</a>
        </div>
      </div>
    </section>
  )
}
