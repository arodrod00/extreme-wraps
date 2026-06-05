import styles from './Hero.module.css'
import BgTools from '../../components/BgTools/BgTools'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <BgTools variant="light" seed={0} />

      {/* Left sidebar strip */}
      <aside className={styles.sidebar} aria-hidden="true">
        <span className={styles.sidebarText}>Miami · FL · 33177</span>
        <span className={styles.sidebarDot} />
        <span className={styles.sidebarText}>IWS · Wraps · Print</span>
      </aside>

      {/* Main content */}
      <div className={styles.content}>

        {/* Registration marks */}
        <span className="reg-mark reg-mark--tl" aria-hidden="true" />
        <span className="reg-mark reg-mark--tr" aria-hidden="true" />
        <span className="reg-mark reg-mark--bl" aria-hidden="true" />
        <span className="reg-mark reg-mark--br" aria-hidden="true" />

        {/* Stamp */}
        <div className={styles.stamp} aria-label="5 star rated in Miami">
          <span className={styles.stampNum}>5.0</span>
          <span className={styles.stampText}>FIVE STAR<br />MIAMI</span>
        </div>

        {/* Headline area */}
        <div className={styles.headline}>
          <p className={styles.overprint}>
            <span className={styles.overprintLine} />
            It's a Wrap Solution
            <span className={styles.overprintSlash}>//</span>
          </p>

          <h1 className={styles.title}>
            <span>IT'S</span>
            <span className={styles.titleGold}>A WRAP</span>
            <span className={styles.titleSub}>&amp; PRINTING</span>
          </h1>

          <p className={styles.sub}>
            Premium vehicle wraps &amp; custom printing in Miami.<br />
            We make your vehicle impossible to ignore.
          </p>

          <div className={styles.actions}>
            <a href="#contact" className={styles.btnPrimary}>Request Quote</a>
            <a href="#gallery" className={styles.btnSecondary}>See Gallery →</a>
          </div>
        </div>

        {/* Preview card */}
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
            100+ Colors &amp; Finishes · <strong>In Stock</strong>
          </p>
        </div>
      </div>

    </section>
  )
}
