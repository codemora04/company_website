import { createContext, useContext, useState, useEffect } from 'react'
import translations from '../data/translations'

const LANGS = ['fr', 'en', 'ar']
const LANG_KEY = 'baltimar-lang'

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem(LANG_KEY)
    return LANGS.includes(saved) ? saved : 'fr'
  })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir  = lang === 'ar' ? 'rtl' : 'ltr'

    if (lang === 'ar') loadArabicFont()
  }, [lang])

  function t(key) {
    const dict = translations[lang] ?? translations.fr
    return dict[key] ?? translations.fr[key] ?? key
  }

  /* For keys whose value contains HTML (<span> wrappers for gradients).
     The caller must use dangerouslySetInnerHTML={{ __html: tHTML(key) }}.
     Only used for known-static translation strings — never user input. */
  function tHTML(key) {
    return t(key)
  }

  function setLang(newLang) {
    if (!LANGS.includes(newLang)) return
    localStorage.setItem(LANG_KEY, newLang)
    setLangState(newLang)
  }

  return (
    <I18nContext.Provider value={{ lang, t, tHTML, setLang }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}

function loadArabicFont() {
  if (document.getElementById('baltimar-arabic-font')) return
  const link    = document.createElement('link')
  link.id       = 'baltimar-arabic-font'
  link.rel      = 'stylesheet'
  link.href     = 'https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap'
  document.head.appendChild(link)
}
