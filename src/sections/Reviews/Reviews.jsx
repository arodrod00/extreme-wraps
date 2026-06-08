import styles from './Reviews.module.css'
import BgTools from '../../components/BgTools/BgTools'
import { useLang } from '../../contexts/LangContext'
import { t } from '../../i18n/translations'

// Reviews stay in original language (real client quotes from Google)
const REVIEWS = [
  {
    id: 1,
    name: 'Dan Gazitua',
    location: 'Miami, FL',
    stars: 5,
    date: '9 months ago',
    text: '"Awesome job on my Mustang! Great service, quality work and great price. The stripes on my car were 6 years old and flaking off something nasty. Looks as good as new now. This is the place to go."',
    tag: 'Quality & Service',
  },
  {
    id: 2,
    name: 'Mister Gumbi',
    location: 'Miami, FL',
    stars: 5,
    date: '2 years ago',
    text: '"I highly recommend Xtreme Wraps for any of your wrap needs. Not only did they come thru with a flawless wrap job for my windshield frame, but they stuck to their word on pricing even though the removal of my 19 year old wrap was included."',
    tag: 'Trusted & Honest',
  },
  {
    id: 3,
    name: 'George Sanchez',
    location: 'Miami, FL · Local Guide · 69 reviews',
    stars: 5,
    date: '2 years ago',
    text: '"Xtreme Wraps is the only place to go for Vinyl 3M wraps for your car! Marcos is a legend at providing the best customer service and vinyl wrapping. I got a beautiful gloss black with metal flakes roof wrap and side mirror wrap."',
    tag: 'Best in Miami',
  },
]

function Stars({ count }) {
  return <span className={styles.stars} aria-label={`${count} stars`}>{'★'.repeat(count)}</span>
}

export default function Reviews() {
  const { lang } = useLang()
  const tx = t[lang].reviews

  return (
    <section id="reviews" className={styles.section}>
      <BgTools variant="dark" seed={2} />

      <div className={styles.header}>
        <div className={styles.ratingBlock}>
          <span className={styles.ratingNum}>5.0</span>
          <div className={styles.ratingMeta}>
            <Stars count={5} />
            <span className={styles.ratingLabel}>{tx.ratingLabel}</span>
          </div>
        </div>

        <div className={styles.headerCenter}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            {tx.tag}
          </span>
          <h2 className={styles.sectionTitle}>
            {tx.title[0]}<br />
            {tx.title[1]} <span className={styles.gold}>{tx.titleGold}</span>
          </h2>
        </div>

        <a
          href="https://www.google.com/maps/search/?api=1&query=Xtreme+Wraps+12472+SW+128th+St+Miami+FL+33186"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.allReviewsCta}
        >
          {tx.ctaLine1}<br />
          <span>{tx.ctaLine2}</span>
        </a>
      </div>

      <div className={styles.grid}>
        {REVIEWS.map((review) => (
          <article key={review.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.clippingMark}>✂</span>
              <span className={styles.reviewTag}>{review.tag}</span>
            </div>
            <blockquote className={styles.quote}>{review.text}</blockquote>
            <Stars count={review.stars} />
            <div className={styles.cardFooter}>
              <div className={styles.reviewer}>
                <span className={styles.reviewerInitial}>{review.name.charAt(0)}</span>
                <div>
                  <strong className={styles.reviewerName}>{review.name}</strong>
                  <span className={styles.reviewerLocation}>{review.location}</span>
                </div>
              </div>
              <span className={styles.reviewDate}>{review.date}</span>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.badge}>
        <span className={styles.badgeInner}>
          <span className={styles.badgeStar}>★</span>
          {tx.badgeText}
        </span>
      </div>
    </section>
  )
}
