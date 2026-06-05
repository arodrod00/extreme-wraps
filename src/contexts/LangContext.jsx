import { createContext, useContext, useState } from 'react'

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState(
    () => localStorage.getItem('iws-lang') || 'en'
  )

  function toggleLang() {
    const next = lang === 'en' ? 'es' : 'en'
    localStorage.setItem('iws-lang', next)
    setLang(next)
  }

  return (
    <LangContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}
