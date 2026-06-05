import styles from './Reviews.module.css'
import BgTools from '../../components/BgTools/BgTools'

const REVIEWS = [
  {
    id: 1,
    name: 'Reinaldo Barreda',
    location: 'Miami, FL',
    stars: 5,
    date: '4 months ago',
    text: '"Me gustaría expresar mi más sincero agradecimiento por el excelente servicio y la calidad de impresión que me hicieron con colores muy vibrantes. La atención al cliente fue excepcional — me explicaron todo el proceso."',
    tag: 'Quality & Service',
  },
  {
    id: 2,
    name: 'Info Sales',
    location: 'Miami, FL',
    stars: 5,
    date: '4 months ago',
    text: '"I have had the pleasure of working with Hansy and Suzy from It\'s A Wrap for several years, and I am consistently impressed by their commitment to quality and professional integrity."',
    tag: 'Long-Term Client',
  },
  {
    id: 3,
    name: 'Betty Miranda',
    location: 'Miami, FL · Local Guide',
    stars: 5,
    date: '4 months ago',
    text: '"It\'s a Wrap and Printing es la mejor compañía de este tipo en Miami — seriedad, calidad y eficiencia EXTREMA en el trabajo. SÚPER RECOMENDADO."',
    tag: 'Best in Miami',
  },
]

function Stars({ count }) {
  return (
    <span className={styles.stars} aria-label={`${count} stars`}>
      {'★'.repeat(count)}
    </span>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className={styles.section}>
      <BgTools variant="dark" seed={2} />

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.ratingBlock}>
          <span className={styles.ratingNum}>5.0</span>
          <div className={styles.ratingMeta}>
            <Stars count={5} />
            <span className={styles.ratingLabel}>17 Google Reviews</span>
          </div>
        </div>

        <div className={styles.headerCenter}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            What Clients Say
          </span>
          <h2 className={styles.sectionTitle}>
            The Proof is in<br />
            the <span className={styles.gold}>Work.</span>
          </h2>
        </div>

        <a
          href="https://maps.app.goo.gl/itsawrap"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.allReviewsCta}
        >
          Read All Reviews<br />
          <span>on Google →</span>
        </a>
      </div>

      {/* Reviews grid */}
      <div className={styles.grid}>
        {REVIEWS.map((review, i) => (
          <article key={review.id} className={styles.card}>

            {/* Clipping top */}
            <div className={styles.cardHeader}>
              <span className={styles.clippingMark}>✂</span>
              <span className={styles.reviewTag}>{review.tag}</span>
            </div>

            {/* Quote */}
            <blockquote className={styles.quote}>
              {review.text}
            </blockquote>

            {/* Stars */}
            <Stars count={review.stars} />

            {/* Footer */}
            <div className={styles.cardFooter}>
              <div className={styles.reviewer}>
                <span className={styles.reviewerInitial}>
                  {review.name.charAt(0)}
                </span>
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

      {/* Bottom badge */}
      <div className={styles.badge}>
        <span className={styles.badgeInner}>
          <span className={styles.badgeStar}>★</span>
          Rated 5.0 on Google · Miami's Top Wrap Shop
        </span>
      </div>

    </section>
  )
}
