import styles from './Lab.module.css'
import BgTools from '../../components/BgTools/BgTools'
import { useLang } from '../../contexts/LangContext'
import { t } from '../../i18n/translations'

export default function Lab() {
  const { lang } = useLang()
  const tx = t[lang].lab

  return (
    <section id="lab" className={styles.section}>
      <BgTools variant="light" seed={4} />

      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            {tx.tag}
            <span className={styles.tagSlash}>//</span>
            {tx.tagSub}
          </span>
          <h2 className={styles.sectionTitle}>
            {tx.title[0]}<br />
            <span className={styles.gold}>{tx.title[1]}</span>
          </h2>
        </div>
        <p className={styles.headerDesc}>{tx.desc}</p>
      </div>

      <div className={styles.grid}>
        {tx.services.map((svc) => (
          <article key={svc.num} className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.cardNum}>{svc.num}</span>
              <span className={styles.cardTag}>{svc.slug}</span>
              <span className={styles.cardService}>{svc.tag}</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{svc.title}</h3>
              <p className={styles.cardDesc}>{svc.desc}</p>
              <ul className={styles.benefits}>
                {svc.benefits.map((b, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <span className={styles.check} aria-hidden="true">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.cardStat}>
              <span className={styles.statNum}>{svc.stat}</span>
              <div className={styles.statMeta}>
                <span className={styles.statUnit}>{svc.statUnit}</span>
                <span className={styles.statNote}>{svc.statNote}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.bottomStrip}>
        <p className={styles.stripText}>
          <span className={styles.gold}>{tx.stripText}</span>{tx.stripTextSub}
        </p>
        <a href="#contact" className={styles.stripCta}>{tx.stripCta}</a>
      </div>
    </section>
  )
}
