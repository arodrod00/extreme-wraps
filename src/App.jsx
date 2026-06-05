import { useState } from 'react'
import { LangProvider } from './contexts/LangContext'
import Navbar          from './components/Navbar/Navbar'
import WhatsAppButton  from './components/WhatsAppButton/WhatsAppButton'
import PolicyModal     from './components/PolicyModal/PolicyModal'
import Hero            from './sections/Hero/Hero'
import Services        from './sections/Services/Services'
import Lab             from './sections/Lab/Lab'
import Reviews         from './sections/Reviews/Reviews'
import About           from './sections/About/About'
import Contact         from './sections/Contact/Contact'

export default function App() {
  const [policy, setPolicy] = useState(null) // 'privacy' | 'terms' | null

  return (
    <LangProvider>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Lab />
        <Reviews />
        <About />
        <Contact onOpenPolicy={setPolicy} />
      </main>
      <WhatsAppButton />
      {policy && <PolicyModal type={policy} onClose={() => setPolicy(null)} />}
    </LangProvider>
  )
}
