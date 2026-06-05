import Navbar          from './components/Navbar/Navbar'
import WhatsAppButton  from './components/WhatsAppButton/WhatsAppButton'
import Hero            from './sections/Hero/Hero'
import Services        from './sections/Services/Services'
import Lab             from './sections/Lab/Lab'
import Reviews         from './sections/Reviews/Reviews'
import About           from './sections/About/About'
import Contact         from './sections/Contact/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Lab />
        <Reviews />
        <About />
        <Contact />
      </main>
      <WhatsAppButton />
    </>
  )
}
