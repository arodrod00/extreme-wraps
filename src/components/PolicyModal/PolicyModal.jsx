import { useEffect } from 'react'
import styles from './PolicyModal.module.css'
import { useLang } from '../../contexts/LangContext'
import { t } from '../../i18n/translations'

export default function PolicyModal({ type, onClose }) {
  const { lang } = useLang()
  const tx = t[lang].policy
  // Lock scroll + close on Escape
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={e => e.stopPropagation()}>

        <div className={styles.header}>
          <div>
            <span className={styles.tag}>{tx.tag}</span>
            <h2 className={styles.title}>
              {type === 'privacy' ? tx.privacyTitle : tx.termsTitle}
            </h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className={styles.body}>
          {type === 'privacy' ? <PrivacyPolicy /> : <TermsConditions />}
        </div>

        <div className={styles.footer}>
          <span>It's a Wrap &amp; Printing · Miami, FL · info@itsawrapandprinting.com</span>
          <button className={styles.closeBtn2} onClick={onClose}>{tx.close}</button>
        </div>

      </div>
    </div>
  )
}

function PrivacyPolicy() {
  return (
    <>
      <p className="meta">Last updated: June 2026</p>

      <h3>1. Information We Collect</h3>
      <p>When you submit a quote request through our website, we collect the following information that you voluntarily provide:</p>
      <ul>
        <li>Full name</li>
        <li>Email address</li>
        <li>Phone number</li>
        <li>Vehicle information (year, make, model)</li>
        <li>Service interest and message content</li>
      </ul>
      <p>We may also collect anonymous usage data through Google Analytics (page views, session duration, device type) to improve our website experience.</p>

      <h3>2. How We Use Your Information</h3>
      <p>The information you provide is used exclusively to:</p>
      <ul>
        <li>Respond to your quote request via email or WhatsApp</li>
        <li>Provide estimates and service information for your vehicle</li>
        <li>Follow up on your inquiry if you have not received a response</li>
      </ul>
      <p>We do not use your information for automated marketing campaigns without your consent.</p>

      <h3>3. How We Share Your Information</h3>
      <p>We do <strong>not</strong> sell, rent, or share your personal information with third parties for their marketing purposes. Your information may be shared only in the following limited circumstances:</p>
      <ul>
        <li>With communication platforms (WhatsApp, email) to deliver your message to our team</li>
        <li>As required by law or to comply with a legal process</li>
      </ul>

      <h3>4. Data Retention</h3>
      <p>We retain your contact information only as long as necessary to fulfill your quote request and any resulting service relationship. You may request deletion of your data at any time by contacting us at <strong>info@itsawrapandprinting.com</strong>.</p>

      <h3>5. Cookies & Analytics</h3>
      <p>Our website may use Google Analytics to collect anonymized data about website traffic. This data cannot be used to personally identify you. You can opt out of Google Analytics tracking by installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>.</p>

      <h3>6. Security</h3>
      <p>We take reasonable measures to protect your personal information. However, no transmission over the internet is 100% secure. We encourage you to use our WhatsApp or phone line for sensitive communications.</p>

      <h3>7. Your Rights</h3>
      <p>You have the right to:</p>
      <ul>
        <li>Request access to the personal data we hold about you</li>
        <li>Request correction or deletion of your data</li>
        <li>Opt out of any future communications from us</li>
      </ul>
      <p>To exercise any of these rights, contact us at <strong>info@itsawrapandprinting.com</strong> or call <strong>(305) 879-2214</strong>.</p>

      <h3>8. Changes to This Policy</h3>
      <p>We may update this Privacy Policy from time to time. Changes will be reflected by updating the "Last updated" date at the top of this page.</p>

      <h3>9. Contact</h3>
      <p>It's a Wrap &amp; Printing<br />16225 SW 117th Ave, Unit 22D<br />Miami, FL 33177<br />info@itsawrapandprinting.com<br />(305) 879-2214</p>
    </>
  )
}

function TermsConditions() {
  return (
    <>
      <p className="meta">Last updated: June 2026</p>

      <h3>1. Acceptance of Terms</h3>
      <p>By accessing and using the website of It's a Wrap &amp; Printing ("we," "us," or "our"), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use this website.</p>

      <h3>2. Use of the Website</h3>
      <p>This website is provided for informational purposes and to facilitate quote requests for vehicle wrap and printing services. You agree to use it only for lawful purposes and in a manner that does not infringe the rights of others.</p>

      <h3>3. Quote Requests</h3>
      <p>Submitting a quote request through this website does <strong>not</strong> constitute a binding contract or guarantee of service. All quotes are estimates based on the information provided and are subject to:</p>
      <ul>
        <li>In-person vehicle inspection</li>
        <li>Material availability at the time of service</li>
        <li>Final written agreement between both parties</li>
      </ul>
      <p>Prices are subject to change without notice.</p>

      <h3>4. Services</h3>
      <p>It's a Wrap &amp; Printing offers vehicle wraps, paint protection film (PPF), window tint, custom printing, fleet graphics, and related design services. All services are performed at our Miami facility unless otherwise agreed in writing.</p>

      <h3>5. Intellectual Property</h3>
      <p>All content on this website — including text, graphics, logos, and design — is the property of It's a Wrap &amp; Printing and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>

      <h3>6. Limitation of Liability</h3>
      <p>To the maximum extent permitted by Florida law, It's a Wrap &amp; Printing shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website or reliance on its content. Our total liability for any claim shall not exceed the amount paid for the specific service in question.</p>

      <h3>7. Third-Party Links</h3>
      <p>This website may contain links to third-party websites (e.g., Google Maps, Instagram, WhatsApp). We are not responsible for the content or privacy practices of those sites.</p>

      <h3>8. Governing Law</h3>
      <p>These Terms and Conditions are governed by the laws of the State of Florida, United States. Any disputes shall be resolved in the courts of Miami-Dade County, Florida.</p>

      <h3>9. Changes to These Terms</h3>
      <p>We reserve the right to modify these Terms at any time. Continued use of the website after changes are posted constitutes your acceptance of the revised Terms.</p>

      <h3>10. Contact</h3>
      <p>It's a Wrap &amp; Printing<br />16225 SW 117th Ave, Unit 22D<br />Miami, FL 33177<br />info@itsawrapandprinting.com<br />(305) 879-2214</p>
    </>
  )
}
