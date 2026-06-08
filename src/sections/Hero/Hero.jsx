import styles from './Hero.module.css'
import BgTools from '../../components/BgTools/BgTools'
import { useLang } from '../../contexts/LangContext'
import { t } from '../../i18n/translations'

export default function Hero() {
  const { lang } = useLang()
  const tx = t[lang].hero

  return (
    <section className={styles.hero}>
      <BgTools variant="light" seed={0} />

      <aside className={styles.sidebar} aria-hidden="true">
        <span className={styles.sidebarText}>Miami · FL · 33186</span>
        <span className={styles.sidebarDot} />
        <span className={styles.sidebarText}>XW · Wraps · PPF · Tint</span>
      </aside>

      <div className={styles.content}>
        <span className="reg-mark reg-mark--tl" aria-hidden="true" />
        <span className="reg-mark reg-mark--tr" aria-hidden="true" />
        <span className="reg-mark reg-mark--bl" aria-hidden="true" />
        <span className="reg-mark reg-mark--br" aria-hidden="true" />

        <div className={styles.stamp} aria-label="5 star rated in Miami">
          <span className={styles.stampNum}>5.0</span>
          <span className={styles.stampText}>{tx.stampText}</span>
        </div>

        <div className={styles.headline}>
          <p className={styles.overprint}>
            <span className={styles.overprintLine} />
            {tx.overprint}
            <span className={styles.overprintSlash}>//</span>
          </p>

          <h1 className={styles.title}>
            <span>{tx.titleLine1}</span>
            <span className={styles.titleGold}>{tx.titleLine2}</span>
            <span className={styles.titleSub}>{tx.titleLine3}</span>
          </h1>

          <p className={styles.sub}>
            {tx.sub.split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </p>

          <div className={styles.actions}>
            <a href="#contact" className={styles.btnPrimary}>{tx.btnPrimary}</a>
            <a href="#gallery" className={styles.btnSecondary}>{tx.btnSecondary}</a>
          </div>
        </div>

        <div className={styles.previewCard} aria-hidden="true">
          <span className={styles.previewLabel}>3M CERTIFIED</span>
          <div className={styles.previewImg}>
            <img
              src="/images/wrap-swatches.jpg"
              alt="3M Wrap Film color swatches"
              className={styles.previewPhoto}
            />
          </div>
          <p className={styles.previewCaption}>
            {tx.previewCaption} <strong>{tx.previewCaptionStrong}</strong>
          </p>
        </div>
      </div>
    </section>
  )
}
