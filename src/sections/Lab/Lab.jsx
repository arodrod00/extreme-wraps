import styles from './Lab.module.css'
import BgTools from '../../components/BgTools/BgTools'

const SERVICES = [
  {
    num: '01',
    tag: 'Vehicle Wrap',
    slug: 'WRAP',
    title: 'Transform & Protect',
    desc: 'A professional vinyl wrap does more than change your look — it shields your factory paint and turns every mile into a statement.',
    benefits: [
      'Protects original paint from UV, chips & scratches',
      '100% reversible — remove anytime with no damage',
      'Infinite color & finish options: matte, gloss, satin, chrome',
      'Increases resale value — factory paint stays pristine',
      'Lasts 5–7 years with basic maintenance',
      'Mobile advertising 24/7 for fleet vehicles',
    ],
    stat: '5–7',
    statUnit: 'YEAR LIFESPAN',
    statNote: 'avg. professionally installed wrap',
  },
  {
    num: '02',
    tag: 'Paint Protection Film',
    slug: 'PPF',
    title: 'Invisible Armor',
    desc: 'PPF is a virtually invisible urethane film that acts as a sacrificial shield between your paint and everything the road throws at it.',
    benefits: [
      'Self-healing surface — light scratches disappear with heat',
      'Guards against rock chips, road debris & bug acids',
      'Blocks 99% of UV rays — prevents paint fading',
      'Repels dirt, water & contaminants (hydrophobic)',
      'Preserves factory paint for maximum resale value',
      'Coverage: bumper, hood, mirrors, full vehicle',
    ],
    stat: '10',
    statUnit: 'YEAR WARRANTY',
    statNote: 'on premium PPF film installations',
  },
  {
    num: '03',
    tag: 'Window Tint',
    slug: 'TINT',
    title: 'Cool, Private, Safe',
    desc: 'High-performance window tint goes beyond privacy — it\'s a heat blocker, UV shield, and safety layer all in one.',
    benefits: [
      'Reduces interior heat by up to 60% in Miami sun',
      'Blocks 99% of harmful UV rays — protects skin & interior',
      'Cuts glare for safer, more comfortable driving',
      'Protects dashboard & upholstery from fading & cracking',
      'Enhanced privacy and theft deterrence',
      'Shard retention — film holds glass together on impact',
    ],
    stat: '60%',
    statUnit: 'HEAT REDUCTION',
    statNote: 'interior temp on a Miami summer day',
  },
]

export default function Lab() {
  return (
    <section id="lab" className={styles.section}>
      <BgTools variant="light" seed={4} />

      {/* Section header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            The Lab
            <span className={styles.tagSlash}>//</span>
            IWS Knowledge
          </span>
          <h2 className={styles.sectionTitle}>
            Why Protect<br />
            <span className={styles.gold}>Your Ride?</span>
          </h2>
        </div>
        <p className={styles.headerDesc}>
          Whether you're after a bold new look, invisible armor, or cooler cabin temps — we break down exactly what each service does for your vehicle.
        </p>
      </div>

      {/* Three-column spec grid */}
      <div className={styles.grid}>
        {SERVICES.map((svc) => (
          <article key={svc.num} className={styles.card}>

            {/* Card top bar */}
            <div className={styles.cardTop}>
              <span className={styles.cardNum}>{svc.num}</span>
              <span className={styles.cardTag}>{svc.slug}</span>
              <span className={styles.cardService}>{svc.tag}</span>
            </div>

            {/* Card body */}
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{svc.title}</h3>
              <p className={styles.cardDesc}>{svc.desc}</p>

              {/* Benefits */}
              <ul className={styles.benefits}>
                {svc.benefits.map((b, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <span className={styles.check} aria-hidden="true">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Stat footer */}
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

      {/* Bottom CTA strip */}
      <div className={styles.bottomStrip}>
        <p className={styles.stripText}>
          <span className={styles.gold}>Not sure what you need?</span> Our team will walk you through the best option for your vehicle and budget.
        </p>
        <a href="#contact" className={styles.stripCta}>
          Get a Free Consultation →
        </a>
      </div>

    </section>
  )
}
