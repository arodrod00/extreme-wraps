import styles from './Services.module.css'
import BgTools from '../../components/BgTools/BgTools'

const SERVICES = [
  {
    num: '01',
    title: 'Vehicle Wraps',
    tag: 'Full · Partial · Color Change',
    desc: 'Transform your vehicle with premium vinyl wraps. Full wraps, partial wraps, and color changes — every inch cut and applied with precision.',
    highlights: ['Full Vehicle Wraps', 'Partial Wraps', 'Color Change Wraps', 'Chrome & Matte Finishes'],
    size: 'large',
  },
  {
    num: '02',
    title: 'Custom Printing',
    tag: 'Banners · Signage · Decals',
    desc: 'High-resolution printing for any surface. Banners, business signage, window decals, and promotional materials that demand attention.',
    highlights: ['Large Format Banners', 'Window Graphics', 'Wall Murals', 'Business Signage'],
    size: 'small',
  },
  {
    num: '03',
    title: 'Fleet Graphics',
    tag: 'Trucks · Vans · Commercial',
    desc: 'Turn your company vehicles into moving billboards. Consistent, professional graphics across your entire fleet — done right, every time.',
    highlights: ['Box Trucks', 'Cargo Vans', 'Company Cars', 'Trailers'],
    size: 'small',
  },
  {
    num: '04',
    title: 'Design Studio',
    tag: 'Concept · Layout · Ready-to-Print',
    desc: 'No artwork? No problem. Our in-house design team creates wrap-ready graphics that make your vehicle stand out from every angle.',
    highlights: ['Custom Concepts', 'Brand Guidelines', 'Print-Ready Files', 'Revisions Included'],
    size: 'large',
  },
]

export default function Services() {
  return (
    <section id="wraps" className={styles.section}>
      <BgTools variant="light" seed={1} />

      {/* Section header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            What We Do
          </span>
          <h2 className={styles.sectionTitle}>
            Our <span className={styles.gold}>Services</span>
          </h2>
        </div>
        <p className={styles.headerDesc}>
          From single vehicles to full fleets — premium wraps and printing crafted in Miami with obsessive attention to detail.
        </p>
      </div>

      {/* Services grid */}
      <div className={styles.grid}>
        {SERVICES.map((svc) => (
          <article
            key={svc.num}
            className={`${styles.card} ${styles[svc.size]}`}
          >
            {/* Card top bar */}
            <div className={styles.cardTop}>
              <span className={styles.cardNum}>{svc.num}</span>
              <span className={styles.cardTag}>{svc.tag}</span>
            </div>

            {/* Card body */}
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{svc.title}</h3>
              <p className={styles.cardDesc}>{svc.desc}</p>

              {/* Highlights list */}
              <ul className={styles.highlights}>
                {svc.highlights.map((h) => (
                  <li key={h} className={styles.highlightItem}>
                    <span className={styles.highlightDot} />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Card footer */}
            <div className={styles.cardFooter}>
              <a href="#contact" className={styles.cardCta}>
                Request Quote →
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom strip */}
      <div className={styles.bottomStrip}>
        <span className={styles.stripText}>Miami, FL · Mon–Fri 9am–4pm · (305) 879-2214</span>
        <a href="#contact" className={styles.stripCta}>Get a Free Quote</a>
      </div>

    </section>
  )
}
