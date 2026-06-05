import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'
import { useLang } from '../../contexts/LangContext'
import { t } from '../../i18n/translations'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, toggleLang } = useLang()
  const tx = t[lang].navbar

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  function close() { setMenuOpen(false) }

  return (
    <header className={styles.nav}>
      {/* Logo */}
      <a href="#" className={styles.logo} onClick={close}>
        <span className={styles.logoBadge}>IWS</span>
        <span className={styles.logoName}>It's a Wrap &amp; Printing</span>
      </a>

      {/* Desktop Links */}
      <nav aria-label="Main navigation" className={styles.desktopNav}>
        <ul className={styles.links}>
          {tx.links.map((label, i) => (
            <li key={tx.hrefs[i]}>
              <a href={tx.hrefs[i]} className={styles.link}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Language toggle + Desktop CTA */}
      <div className={styles.actions}>
        <button className={styles.langBtn} onClick={toggleLang} aria-label="Toggle language">
          {lang === 'en' ? 'ES' : 'EN'}
        </button>
        <a href="#contact" className={styles.cta}>{tx.cta}</a>
      </div>

      {/* Hamburger button */}
      <button
        className={`${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ''}`}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(o => !o)}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>

      {/* Mobile menu */}
      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.mobileLinks}>
          {tx.links.map((label, i) => (
            <li key={tx.hrefs[i]}>
              <a href={tx.hrefs[i]} className={styles.mobileLink} onClick={close}>{label}</a>
            </li>
          ))}
        </ul>
        <div className={styles.mobileBottom}>
          <a href="#contact" className={styles.mobileCta} onClick={close}>{tx.cta} →</a>
          <button className={styles.mobileLang} onClick={toggleLang}>
            {lang === 'en' ? '🇪🇸 Español' : '🇺🇸 English'}
          </button>
        </div>
      </div>

      {menuOpen && <div className={styles.backdrop} onClick={close} aria-hidden="true" />}
    </header>
  )
}
