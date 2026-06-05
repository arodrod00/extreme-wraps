import styles from './Services.module.css'
import BgTools from '../../components/BgTools/BgTools'
import { useLang } from '../../contexts/LangContext'
import { t } from '../../i18n/translations'

const SIZES = ['large', 'small', 'small', 'large']
const NUMS  = ['01', '02', '03', '04']

export default function Services() {
  const { lang } = useLang()
  const tx = t[lang].services

  return (
    <section id="wraps" className={styles.section}>
      <BgTools variant="light" seed={1} />

      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            {tx.tag}
          </span>
          <h2 className={styles.sectionTitle}>
            {tx.title.map((line, i) => (
              <span key={i}>
                {i === 1 ? <span className={styles.gold}>{line}</span> : line}
                {i < tx.title.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </div>
        <p className={styles.headerDesc}>{tx.desc}</p>
      </div>

      <div className={styles.grid}>
        {tx.cards.map((svc, i) => (
          <article key={NUMS[i]} className={`${styles.card} ${styles[SIZES[i]]}`}>
            <div className={styles.cardTop}>
              <span className={styles.cardNum}>{NUMS[i]}</span>
              <span className={styles.cardTag}>{svc.tag}</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>
                {svc.title.split('\n').map((line, j) => (
                  <span key={j}>{line}{j === 0 && <br />}</span>
                ))}
              </h3>
              <p className={styles.cardDesc}>{svc.desc}</p>
              <ul className={styles.highlights}>
                {svc.highlights.map((h) => (
                  <li key={h} className={styles.highlightItem}>
                    <span className={styles.highlightDot} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.cardFooter}>
              <a href="#contact" className={styles.cardCta}>{svc.cta}</a>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.bottomStrip}>
        <span className={styles.stripText}>{tx.stripAddr} · {tx.stripPhone}</span>
        <a href="#contact" className={styles.stripCta}>{tx.stripCta}</a>
      </div>
    </section>
  )
}
