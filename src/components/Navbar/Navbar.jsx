import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Wraps',    href: '#wraps'    },
  { label: 'Lab',      href: '#lab'      },
  { label: 'Reviews',  href: '#reviews'  },
  { label: 'About',    href: '#about'    },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Lock body scroll when menu is open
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
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={styles.link}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Desktop CTA */}
      <a href="#contact" className={styles.cta}>Get a Quote</a>

      {/* Hamburger button — mobile only */}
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

      {/* Mobile menu drawer */}
      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.mobileLinks}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href} className={styles.mobileLink} onClick={close}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className={styles.mobileCta} onClick={close}>
          Get a Quote →
        </a>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div className={styles.backdrop} onClick={close} aria-hidden="true" />
      )}
    </header>
  )
}
