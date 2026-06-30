import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useI18n } from '../context/I18nContext'

const LANGS = [
  { code: 'fr', label: 'FR — Français' },
  { code: 'en', label: 'EN — English' },
  { code: 'ar', label: 'AR — عربية' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled,   setScrolled]   = useState(false)
  const [langOpen,   setLangOpen]   = useState(false)
  const { toggleTheme }             = useTheme()
  const { lang, t, setLang }        = useI18n()
  const location                    = useLocation()
  const langRef                     = useRef(null)

  /* Scroll → scrolled class (same behaviour as vanilla scroll listener) */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Close lang dropdown on outside click */
  useEffect(() => {
    const onOutsideClick = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('click', onOutsideClick)
    return () => document.removeEventListener('click', onOutsideClick)
  }, [])

  /* Close mobile menu on route change */
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isActive = (path) => location.pathname === path

  const ThemeToggle = () => (
    <button className="theme-toggle" aria-label="Basculer le thème" onClick={toggleTheme}>
      <svg className="theme-toggle__moon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <svg className="theme-toggle__sun" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
      </svg>
    </button>
  )

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="container">
        <div className="navbar__inner">

          {/* Logo — standardised to logo3.jpg across all pages */}
          <Link to="/" className="navbar__logo" aria-label="Baltimar">
            <img src="/images/logo3.jpg" alt="Baltimar" />
          </Link>

          {/* Desktop links */}
          <div className="navbar__links">
            <Link to="/"        className={isActive('/')        ? 'active' : ''}>{t('nav.home')}</Link>
            <Link to="/about"   className={isActive('/about')   ? 'active' : ''}>{t('nav.about')}</Link>
            <Link to="/products"className={isActive('/products') ? 'active' : ''}>{t('nav.products')}</Link>

            <ThemeToggle />

            {/* Language switcher */}
            <div className="lang-switcher" ref={langRef}>
              <button
                className="lang-btn"
                aria-haspopup="true"
                aria-expanded={langOpen}
                onClick={(e) => { e.stopPropagation(); setLangOpen(o => !o) }}
              >
                <span>{lang.toUpperCase()}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className={`lang-dropdown${langOpen ? ' lang-dropdown--open' : ''}`} role="listbox">
                {LANGS.map(l => (
                  <button
                    key={l.code}
                    className={`lang-option${lang === l.code ? ' lang-option--active' : ''}`}
                    role="option"
                    onClick={(e) => { e.stopPropagation(); setLang(l.code); setLangOpen(false) }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <Link to="/#contact" className="btn btn--primary navbar__cta" style={{ padding: '0.6rem 1.25rem' }}>
              {t('nav.contact')}
            </Link>
          </div>

          {/* Mobile action buttons */}
          <div className="navbar__actions">
            <ThemeToggle />
            <button
              className={`navbar__hamburger${mobileOpen ? ' open' : ''}`}
              aria-label="Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(o => !o)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile${mobileOpen ? ' open' : ''}`}>
        <div className="navbar__mobile-inner">
          <Link to="/"         onClick={() => setMobileOpen(false)}>{t('nav.home')}</Link>
          <Link to="/about"    onClick={() => setMobileOpen(false)}>{t('nav.about')}</Link>
          <Link to="/products" onClick={() => setMobileOpen(false)}>{t('nav.products')}</Link>
          <Link to="/#contact" onClick={() => setMobileOpen(false)} className="btn btn--primary" style={{ width: 'fit-content' }}>
            {t('nav.contact')}
          </Link>

          {/* Mobile language switcher */}
          <div className="lang-switcher-mobile">
            {LANGS.map(l => (
              <button
                key={l.code}
                className={`lang-option${lang === l.code ? ' lang-option--active' : ''}`}
                data-lang={l.code}
                onClick={() => { setLang(l.code); setMobileOpen(false) }}
              >
                {l.code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
