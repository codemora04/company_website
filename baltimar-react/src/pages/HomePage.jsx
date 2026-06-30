import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import useScrollReveal from '../hooks/useScrollReveal'

const SUPABASE_URL = 'your_supabase_project_url'
const SUPABASE_KEY = 'your_supabase_anon_key'

export default function HomePage() {
  useScrollReveal()

  return (
    <>
      <Hero />
      <Contact />
    </>
  )
}

/* ── Hero ──────────────────────────────────────────────────── */
function Hero() {
  const { t, tHTML } = useI18n()

  return (
    <section id="hero">
      <div className="hero__content">
        <div className="container">
          <div className="hero__inner">

            <div className="hero__badge reveal">
              <span className="badge badge--brand">
                <span className="badge-dot" />
                <span>{t('hero.badge')}</span>
              </span>
            </div>

            <h1
              className="hero__headline reveal reveal-delay-1"
              dangerouslySetInnerHTML={{ __html: tHTML('hero.headline') }}
            />

            <p className="hero__sub reveal reveal-delay-2">{t('hero.sub')}</p>

            <div className="hero__ctas reveal reveal-delay-3">
              <Link to="/products" className="btn btn--primary">
                <span>{t('hero.cta1')}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/#contact" className="btn btn--outline">{t('hero.cta2')}</Link>
            </div>

            <div className="hero__stats reveal reveal-delay-4">
              <div className="hero__stat">
                <div className="hero__stat-top">
                  <span className="hero__stat-icon">🏆</span>
                  <span className="hero__stat-value">30+</span>
                </div>
                <p className="hero__stat-label">{t('hero.stat1')}</p>
              </div>
              <div className="hero__stat">
                <div className="hero__stat-top">
                  <span className="hero__stat-icon">🤝</span>
                  <span className="hero__stat-value">100+</span>
                </div>
                <p className="hero__stat-label">{t('hero.stat2')}</p>
              </div>
              <div className="hero__stat">
                <div className="hero__stat-top">
                  <span className="hero__stat-icon">✅</span>
                  <span className="hero__stat-value">22+</span>
                </div>
                <p className="hero__stat-label">{t('hero.stat3')}</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Contact ───────────────────────────────────────────────── */
function Contact() {
  const { t, tHTML } = useI18n()

  const [fields, setFields] = useState({ name: '', email: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error,   setError]   = useState('')

  const handleChange = (e) => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const resetForm = () => {
    setFields({ name: '', email: '', subject: '', message: '' })
    setError('')
    setSuccess(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const { name, email, message, subject } = fields
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t('form.error.required'))
      return
    }

    /* Supabase not configured yet — fall back to mailto */
    if (SUPABASE_URL === 'your_supabase_project_url') {
      const sub  = encodeURIComponent(`[Baltimar] ${subject || 'Nouveau message'} - ${name}`)
      const body = encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\n${message}`)
      window.location.href = `mailto:khadeyene2580@gmail.com?subject=${sub}&body=${body}`
      setSuccess(true)
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), subject, message: message.trim() }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setSuccess(true)
    } catch {
      setError(t('form.error.server'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact">
      <div className="container">

        <div className="contact__header reveal">
          <span className="badge badge--brand">{t('contact.badge')}</span>
          <h2 className="contact__title" dangerouslySetInnerHTML={{ __html: tHTML('contact.title') }} />
          <p className="contact__sub">{t('contact.sub')}</p>
        </div>

        <div className="contact__layout">

          {/* Hours card */}
          <div className="contact__info reveal">
            <div className="hours-card">
              <div className="hours-card__header">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
                <p className="hours-card__label">{t('contact.hours.label')}</p>
              </div>
              <div className="hours-row">
                <span className="hours-row__day">{t('contact.hours.day1')}</span>
                <span className="hours-row__time">{t('contact.hours.t1')}</span>
              </div>
              <div className="hours-row">
                <span className="hours-row__day">{t('contact.hours.day2')}</span>
                <span className="hours-row__time closed">{t('contact.hours.t2')}</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact__form-wrap reveal reveal-delay-1">

            {success ? (
              <div className="form-success visible">
                <div className="form-success__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <h3 className="form-success__title">{t('form.success.title')}</h3>
                <p className="form-success__desc">{t('form.success.desc')}</p>
                <button className="btn btn--primary" onClick={resetForm}>{t('form.success.btn')}</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">
                      <span>{t('form.name.label')}</span> <span className="form-req">*</span>
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="name"
                      name="name"
                      placeholder={t('form.name.ph')}
                      value={fields.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">
                      <span>{t('form.email.label')}</span> <span className="form-req">*</span>
                    </label>
                    <input
                      className="form-input"
                      type="email"
                      id="email"
                      name="email"
                      placeholder={t('form.email.ph')}
                      value={fields.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group form-space">
                  <label className="form-label" htmlFor="subject">{t('form.subject.label')}</label>
                  <select className="form-select" id="subject" name="subject" value={fields.subject} onChange={handleChange}>
                    <option value="">{t('form.subject.ph')}</option>
                    <option value="devis">{t('form.subject.devis')}</option>
                    <option value="produit">{t('form.subject.prod')}</option>
                    <option value="technique">{t('form.subject.tech')}</option>
                    <option value="partenariat">{t('form.subject.part')}</option>
                    <option value="autre">{t('form.subject.autre')}</option>
                  </select>
                </div>

                <div className="form-group form-space">
                  <label className="form-label" htmlFor="message">
                    <span>{t('form.msg.label')}</span> <span className="form-req">*</span>
                  </label>
                  <textarea
                    className="form-textarea"
                    id="message"
                    name="message"
                    rows={5}
                    placeholder={t('form.msg.ph')}
                    value={fields.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {error && (
                  <div className="form-error" style={{ display: 'flex' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p>{error}</p>
                  </div>
                )}

                <button className="form-submit" type="submit" disabled={loading}>
                  <span>{loading ? t('form.loading') : t('form.submit')}</span>
                  {!loading && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  )}
                  {loading && <div className="spinner" />}
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  )
}
