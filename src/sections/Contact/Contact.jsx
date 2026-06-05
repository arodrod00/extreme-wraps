import { useState, useRef, useEffect } from 'react'
import styles from './Contact.module.css'
import BgTools from '../../components/BgTools/BgTools'

const WA_NUMBER    = '13058792214'
const CONTACT_EMAIL = 'info@itsawrapandprinting.com'

const SERVICES = [
  'Vehicle Wrap — Full',
  'Vehicle Wrap — Partial',
  'Color Change',
  'Custom Printing',
  'Fleet Graphics',
  'Design Studio',
  'Other',
]

const MAKES = [
  'Acura','Alfa Romeo','Audi','BMW','Bentley','Buick','Cadillac',
  'Chevrolet','Chrysler','Dodge','Ferrari','Fiat','Ford','GMC',
  'Genesis','Honda','Hyundai','Infiniti','Jaguar','Jeep','Kia',
  'Lamborghini','Land Rover','Lexus','Lincoln','Maserati','Mazda',
  'McLaren','Mercedes-Benz','MINI','Mitsubishi','Nissan','Porsche',
  'RAM','Rolls-Royce','Subaru','Tesla','Toyota','Volkswagen','Volvo',
  'Other',
]

const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: CURRENT_YEAR - 1989 }, (_, i) => CURRENT_YEAR - i)

const MODELS_BY_MAKE = {
  'Acura':         ['ILX','Integra','MDX','NSX','RDX','RLX','TLX'],
  'Alfa Romeo':    ['Giulia','Giulietta','Stelvio','Tonale'],
  'Audi':          ['A3','A4','A5','A6','A7','A8','e-tron','Q3','Q5','Q7','Q8','R8','RS3','RS5','RS7','S3','S4','S5','S6','TT'],
  'BMW':           ['1 Series','2 Series','3 Series','4 Series','5 Series','6 Series','7 Series','8 Series','i3','i4','i7','iX','M2','M3','M4','M5','M8','X1','X2','X3','X4','X5','X6','X7','Z4'],
  'Bentley':       ['Bentayga','Continental GT','Flying Spur','Mulsanne'],
  'Buick':         ['Enclave','Encore','Envision','LaCrosse'],
  'Cadillac':      ['CT4','CT5','Escalade','Escalade ESV','Lyriq','XT4','XT5','XT6'],
  'Chevrolet':     ['Blazer','Camaro','Colorado','Corvette','Equinox','Express','Impala','Malibu','Silverado 1500','Silverado 2500HD','Silverado 3500HD','Suburban','Tahoe','Traverse','Trax'],
  'Chrysler':      ['300','Pacifica','Voyager'],
  'Dodge':         ['Challenger','Charger','Durango','Grand Caravan','Ram 1500'],
  'Ferrari':       ['296 GTB','488 GTB','812 Superfast','F8 Tributo','Portofino','Roma','SF90 Stradale'],
  'Fiat':          ['124 Spider','500','500X','Tipo'],
  'Ford':          ['Bronco','Bronco Sport','E-Series','EcoSport','Edge','Escape','Expedition','Explorer','F-150','F-250','F-350','Fusion','Maverick','Mustang','Mustang Mach-E','Ranger','Transit','Transit Connect'],
  'GMC':           ['Acadia','Canyon','Envoy','Sierra 1500','Sierra 2500HD','Sierra 3500HD','Terrain','Yukon','Yukon XL'],
  'Genesis':       ['G70','G80','G90','GV70','GV80'],
  'Honda':         ['Accord','Civic','CR-V','CR-Z','Fit','HR-V','Insight','Odyssey','Passport','Pilot','Ridgeline'],
  'Hyundai':       ['Elantra','Ioniq 5','Ioniq 6','Kona','Palisade','Santa Cruz','Santa Fe','Sonata','Tucson','Veloster'],
  'Infiniti':      ['Q50','Q60','QX50','QX55','QX60','QX80'],
  'Jaguar':        ['E-Pace','F-Pace','F-Type','I-Pace','XE','XF'],
  'Jeep':          ['Cherokee','Commander','Compass','Gladiator','Grand Cherokee','Grand Cherokee L','Renegade','Wrangler'],
  'Kia':           ['Carnival','EV6','Forte','K5','Niro','Seltos','Sorento','Soul','Sportage','Stinger','Telluride'],
  'Lamborghini':   ['Aventador','Huracán','Urus'],
  'Land Rover':    ['Defender','Discovery','Discovery Sport','Range Rover','Range Rover Evoque','Range Rover Sport','Range Rover Velar'],
  'Lexus':         ['ES','GS','GX','IS','LC','LS','LX','NX','RC','RX','UX'],
  'Lincoln':       ['Aviator','Corsair','Nautilus','Navigator'],
  'Maserati':      ['Ghibli','GranTurismo','Grecale','Levante','Quattroporte'],
  'Mazda':         ['CX-3','CX-30','CX-5','CX-50','CX-9','Mazda3','Mazda6','MX-5 Miata'],
  'McLaren':       ['570S','600LT','620R','650S','675LT','720S','765LT','Artura','GT'],
  'Mercedes-Benz': ['A-Class','C-Class','CLA','CLS','E-Class','EQE','EQS','G-Class','GLA','GLB','GLC','GLE','GLS','GT','S-Class','SL','Sprinter'],
  'MINI':          ['Clubman','Convertible','Cooper','Countryman','Paceman'],
  'Mitsubishi':    ['Eclipse Cross','Galant','Lancer','Outlander','Outlander Sport'],
  'Nissan':        ['370Z','Altima','Armada','Frontier','GT-R','Kicks','Leaf','Maxima','Murano','Pathfinder','Rogue','Sentra','Titan','Versa'],
  'Porsche':       ['718 Boxster','718 Cayman','911','Cayenne','Macan','Panamera','Taycan'],
  'RAM':           ['1500','2500','3500','ProMaster','ProMaster City'],
  'Rolls-Royce':   ['Cullinan','Dawn','Ghost','Phantom','Spectre','Wraith'],
  'Subaru':        ['Ascent','BRZ','Crosstrek','Forester','Impreza','Legacy','Outback','WRX'],
  'Tesla':         ['Cybertruck','Model 3','Model S','Model X','Model Y'],
  'Toyota':        ['4Runner','Avalon','Camry','Corolla','Crown','GR86','GR Corolla','Highlander','Land Cruiser','Prius','RAV4','Sequoia','Sienna','Supra','Tacoma','Tundra','Venza'],
  'Volkswagen':    ['Arteon','Atlas','Golf','GTI','ID.4','Jetta','Passat','Taos','Tiguan'],
  'Volvo':         ['C40','S60','S90','V60','V90','XC40','XC60','XC90'],
  'Other':         [],
}

export default function Contact({ onOpenPolicy }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '',
    year: '', make: '', model: '',
    message: '',
  })
  const [sent, setSent] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const modelRef = useRef(null)

  // Close suggestions when clicking outside
  useEffect(() => {
    function onClickOutside(e) {
      if (modelRef.current && !modelRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  function handleChange(e) {
    const { name, value } = e.target
    // Reset model when make changes
    if (name === 'make') {
      setForm(prev => ({ ...prev, make: value, model: '' }))
    } else {
      setForm(prev => ({ ...prev, [name]: value }))
    }
  }

  // Models filtered by selected make + what user has typed
  const makeModels = MODELS_BY_MAKE[form.make] ?? []
  const suggestions = form.model.trim() === ''
    ? makeModels
    : makeModels.filter(m => m.toLowerCase().includes(form.model.toLowerCase()))

  function selectSuggestion(model) {
    setForm(prev => ({ ...prev, model }))
    setShowSuggestions(false)
  }

  function buildMessage() {
    const vehicle = [form.year, form.make, form.model].filter(Boolean).join(' ')
    return [
      `Hi! I'd like to request a quote from It's a Wrap & Printing.`,
      ``,
      form.name    ? `Name: ${form.name}`       : '',
      form.phone   ? `Phone: ${form.phone}`     : '',
      form.email   ? `Email: ${form.email}`     : '',
      form.service ? `Service: ${form.service}` : '',
      vehicle      ? `Vehicle: ${vehicle}`      : '',
      form.message ? `\nMessage: ${form.message}` : '',
    ].filter(l => l !== undefined).join('\n').trim()
  }

  function handleWhatsApp(e) {
    e.preventDefault()
    const msg = encodeURIComponent(buildMessage())
    window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`, '_blank')
    setSent(true)
  }

  function handleEmail(e) {
    e.preventDefault()
    const vehicle = [form.year, form.make, form.model].filter(Boolean).join(' ')
    const subject = encodeURIComponent(`Quote Request${form.service ? ` — ${form.service}` : ''}${vehicle ? ` | ${vehicle}` : ''}`)
    const body    = encodeURIComponent(buildMessage())
    window.open(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`, '_blank')
    setSent(true)
  }

  return (
    <section id="contact" className={styles.section}>

      <BgTools variant="light" seed={3} />

      <div className={styles.inner}>

        {/* Left — Info */}
        <div className={styles.infoCol}>
          <span className={styles.sectionTag}>
            <span className={styles.tagLine} />
            Get in Touch
          </span>
          <h2 className={styles.sectionTitle}>
            Let's Wrap<br />
            <span className={styles.gold}>Your Ride.</span>
          </h2>
          <p className={styles.sectionDesc}>
            Ready to transform your vehicle? Drop us a message and we'll get back to you fast — usually same day.
          </p>

          {/* Contact details */}
          <ul className={styles.details}>
            <li className={styles.detailItem}>
              <span className={styles.detailIcon}>📍</span>
              <div>
                <strong>Location</strong>
                <span>16225 SW 117th Ave Unit 22D<br />Miami, FL 33177</span>
              </div>
            </li>
            <li className={styles.detailItem}>
              <span className={styles.detailIcon}>📞</span>
              <div>
                <strong>Phone & WhatsApp</strong>
                <a href="tel:3058792214">(305) 879-2214</a>
              </div>
            </li>
            <li className={styles.detailItem}>
              <span className={styles.detailIcon}>✉️</span>
              <div>
                <strong>Email</strong>
                <a href="mailto:info@itsawrapandprinting.com">
                  info@itsawrapandprinting.com
                </a>
              </div>
            </li>
            <li className={styles.detailItem}>
              <span className={styles.detailIcon}>🕐</span>
              <div>
                <strong>Hours</strong>
                <span>Monday – Friday · 9:00 AM – 4:00 PM<br />Saturday &amp; Sunday — Closed</span>
              </div>
            </li>
          </ul>

          {/* Social */}
          <div className={styles.social}>
            <a
              href="https://instagram.com/itsawrapsolution"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              Instagram @itsawrapsolution →
            </a>
            <a
              href="https://facebook.com/ItsaWrap"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              Facebook ItsaWrap →
            </a>
          </div>
        </div>

        {/* Right — Form */}
        <div className={styles.formCol}>
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <span className={styles.formTitle}>Request a Quote</span>
              <span className={styles.formBadge}>Free · No Obligation</span>
            </div>

            {sent ? (
              <div className={styles.successMsg}>
                <span className={styles.successIcon}>✓</span>
                <strong>Message sent!</strong>
                <p>We'll get back to you shortly.</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={e => e.preventDefault()}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className={styles.input}
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(305) 000-0000"
                      className={styles.input}
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className={styles.input}
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="service">Service</label>
                  <select
                    id="service"
                    name="service"
                    className={styles.select}
                    value={form.service}
                    onChange={handleChange}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Vehicle info divider */}
                <div className={styles.fieldDivider}>
                  <span className={styles.dividerLabel}>Vehicle Info</span>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="year">Year</label>
                    <select
                      id="year"
                      name="year"
                      className={styles.select}
                      value={form.year}
                      onChange={handleChange}
                    >
                      <option value="">Year...</option>
                      {YEARS.map(y => (
                        <option key={y} value={y}>{y}</option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="make">Make</label>
                    <select
                      id="make"
                      name="make"
                      className={styles.select}
                      value={form.make}
                      onChange={handleChange}
                    >
                      <option value="">Brand...</option>
                      {MAKES.map(m => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.field} ref={modelRef}>
                  <label className={styles.label} htmlFor="model">
                    Model
                    {form.make && (
                      <span className={styles.modelHint}>· {form.make}</span>
                    )}
                  </label>
                  <div className={styles.autocompleteWrap}>
                    <input
                      id="model"
                      name="model"
                      type="text"
                      autoComplete="off"
                      placeholder={
                        form.make
                          ? `Type to search ${form.make} models...`
                          : 'Select a make first...'
                      }
                      className={styles.input}
                      value={form.model}
                      disabled={!form.make}
                      onChange={handleChange}
                      onFocus={() => form.make && setShowSuggestions(true)}
                    />
                    {showSuggestions && suggestions.length > 0 && (
                      <ul className={styles.suggestionsList}>
                        {suggestions.map(model => (
                          <li
                            key={model}
                            className={styles.suggestionItem}
                            onMouseDown={() => selectSuggestion(model)}
                          >
                            {model}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your vehicle and what you have in mind..."
                    className={styles.textarea}
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.submitRow}>
                  <button
                    type="button"
                    className={styles.btnWhatsApp}
                    onClick={handleWhatsApp}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    className={styles.btnEmail}
                    onClick={handleEmail}
                  >
                    ✉ Email
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Footer bar */}
      <div className={styles.footerBar}>
        <span className={styles.footerCopy}>
          © {new Date().getFullYear()} It's a Wrap &amp; Printing · Miami, FL
        </span>
        <div className={styles.footerLinks}>
          <button className={styles.footerLink} onClick={() => onOpenPolicy('privacy')}>
            Privacy Policy
          </button>
          <button className={styles.footerLink} onClick={() => onOpenPolicy('terms')}>
            Terms &amp; Conditions
          </button>
        </div>
        <span className={styles.footerTagline}>
          Crafted with precision · IWS
        </span>
      </div>

    </section>
  )
}
