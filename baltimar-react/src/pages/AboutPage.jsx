import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import useScrollReveal from '../hooks/useScrollReveal'

export default function AboutPage() {
  useScrollReveal()
  const { t, tHTML } = useI18n()

  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────── */}
      <section className="products-page-hero">
        <div className="products__bg-blobs">
          <div className="products__blob products__blob--1" />
          <div className="products__blob products__blob--2" />
          <div className="products__blob products__blob--3" />
        </div>
        <div className="container">

          <nav className="breadcrumb reveal" aria-label="Fil d'Ariane">
            <Link to="/">{t('nav.home')}</Link>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
            <span>{t('about.breadcrumb')}</span>
          </nav>

          <div className="products__header reveal">
            <span className="badge badge--dark">
              <span className="badge-dot" /><span>{t('about.badge')}</span>
            </span>
            <h1 className="products__title" dangerouslySetInnerHTML={{ __html: tHTML('about.title') }} />
            <p className="products__sub">{t('about.sub')}</p>
          </div>

        </div>
      </section>


      {/* ── About Main ──────────────────────────────────────────── */}
      <section id="about">
        <div className="about__blob about__blob--tr" />
        <div className="about__blob about__blob--bl" />
        <div className="about__blob about__blob--c" />

        <div className="container">
          <div className="about__inner">

            {/* Two-column cards: Activité + Qualité */}
            <div className="about__two-col">

              {/* Activité */}
              <div className="glass-card reveal">
                <div className="glass-card__blob glass-card__blob--tr" />
                <div className="glass-card__blob glass-card__blob--bl" />
                <div className="glass-card__inner">
                  <span className="badge badge--dark" style={{ marginBottom: '1.25rem' }}>
                    <span className="badge-dot" /><span>{t('about.act.badge')}</span>
                  </span>
                  <h3 className="about__card-title" dangerouslySetInnerHTML={{ __html: tHTML('about.act.title') }} />
                  <p className="about__card-text">{t('about.act.p1')}</p>
                  <p className="about__card-text">{t('about.act.p2')}</p>
                  <p className="about__card-text">{t('about.act.p3')}</p>
                </div>
              </div>

              {/* Qualité */}
              <div className="glass-card reveal reveal-delay-1">
                <div className="glass-card__blob glass-card__blob--tr" />
                <div className="glass-card__blob glass-card__blob--bl" />
                <div className="glass-card__inner">
                  <span className="badge badge--dark" style={{ marginBottom: '1.25rem' }}>
                    <span className="badge-dot" /><span>{t('about.qual.badge')}</span>
                  </span>
                  <h3 className="about__card-title" dangerouslySetInnerHTML={{ __html: tHTML('about.qual.title') }} />
                  <p className="about__card-text" style={{ marginBottom: '1.25rem' }}>{t('about.qual.p1')}</p>

                  <div className="lab-grid">
                    {[
                      ['about.lab.rmn.name',  'about.lab.rmn.desc'],
                      ['about.lab.cpg.name',  'about.lab.cpg.desc'],
                      ['about.lab.spec.name', 'about.lab.spec.desc'],
                      ['about.lab.col.name',  'about.lab.col.desc'],
                      ['about.lab.phys.name', 'about.lab.phys.desc'],
                      ['about.lab.orga.name', 'about.lab.orga.desc'],
                    ].map(([nameKey, descKey]) => (
                      <div className="lab-item" key={nameKey}>
                        <p className="lab-item__name">{t(nameKey)}</p>
                        <p className="lab-item__desc">{t(descKey)}</p>
                      </div>
                    ))}
                  </div>

                  <p className="about__card-text" style={{ marginBottom: '1rem' }}>{t('about.qual.p2')}</p>
                  <div className="cert-badges">
                    <span className="cert-badge">{t('cert.2')}</span>
                    <span className="cert-badge">{t('cert.1')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission / Vision / Valeurs */}
            <div className="glass-card reveal">
              <div className="glass-card__blob glass-card__blob--tr" />
              <div className="glass-card__blob glass-card__blob--bl" />
              <div className="glass-card__inner">
                <span className="badge badge--dark" style={{ marginBottom: '1.5rem' }}>
                  <span className="badge-dot" /><span>{t('about.mvv.badge')}</span>
                </span>
                <div className="mvv-grid">

                  <div className="mvv-card">
                    <div className="mvv-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                    </div>
                    <h4 className="mvv-title">{t('about.mission.title')}</h4>
                    <p className="mvv-desc">{t('about.mission.desc')}</p>
                  </div>

                  <div className="mvv-card mvv-card--accent">
                    <div className="mvv-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                      </svg>
                    </div>
                    <h4 className="mvv-title">{t('about.vision.title')}</h4>
                    <p className="mvv-desc">{t('about.vision.desc')}</p>
                  </div>

                  <div className="mvv-card">
                    <div className="mvv-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </div>
                    <h4 className="mvv-title">{t('about.values.title')}</h4>
                    <ul className="mvv-list">
                      {['about.v1','about.v2','about.v3','about.v4','about.v5'].map(k => (
                        <li key={k}>{t(k)}</li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </div>

            {/* Capability */}
            <div className="glass-card reveal">
              <div className="glass-card__blob glass-card__blob--tr" />
              <div className="glass-card__blob glass-card__blob--bl" />
              <div className="glass-card__inner">
                <span className="badge badge--dark" style={{ marginBottom: '1.25rem' }}>
                  <span className="badge-dot" /><span>{t('about.cap.badge')}</span>
                </span>
                <div className="about__cap-grid">
                  <div>
                    <h3 className="about__card-title">{t('about.cap.title')}</h3>
                    <p className="about__card-text" dangerouslySetInnerHTML={{ __html: tHTML('about.cap.text') }} />
                    <div className="about__mini-stats">
                      <div><p className="mini-stat__value">130+</p><p className="mini-stat__label">{t('about.cap.l1')}</p></div>
                      <div><p className="mini-stat__value">4</p><p className="mini-stat__label">{t('about.cap.l2')}</p></div>
                      <div><p className="mini-stat__value">30+</p><p className="mini-stat__label">{t('about.cap.l3')}</p></div>
                    </div>
                  </div>
                  <ul className="check-list">
                    {['about.cap.c1','about.cap.c2','about.cap.c3','about.cap.c4'].map(k => (
                      <li className="check-item" key={k}>
                        <span className="check-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 7l-11 11-5-5" />
                          </svg>
                        </span>
                        <p className="check-text">{t(k)}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Development objective */}
            <div className="glass-card reveal">
              <div className="glass-card__blob glass-card__blob--tr" />
              <div className="glass-card__blob glass-card__blob--bl" />
              <div className="glass-card__inner">
                <span className="badge badge--dark" style={{ marginBottom: '1.25rem' }}>
                  <span className="badge-dot" /><span>{t('about.dev.badge')}</span>
                </span>
                <div className="about__cap-grid">
                  <div>
                    <h3 className="about__card-title" dangerouslySetInnerHTML={{ __html: tHTML('about.dev.title') }} />
                    <p className="about__card-text" dangerouslySetInnerHTML={{ __html: tHTML('about.dev.text') }} />
                  </div>
                  <ul className="check-list">
                    {['about.dev.c1','about.dev.c2','about.dev.c3','about.dev.c4'].map(k => (
                      <li className="check-item" key={k}>
                        <span className="check-icon">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 3" />
                          </svg>
                        </span>
                        <p className="check-text">{t(k)}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="about__stats reveal">
              {[
                { value: '30+',  key: 'about.stat1' },
                { value: '100+', key: 'about.stat2' },
                { value: '7+',   key: 'about.stat3' },
                { value: '100%', key: 'about.stat4' },
              ].map(({ value, key }) => (
                <div className="about__stat" key={key}>
                  <div className="about__stat-value">{value}</div>
                  <div className="about__stat-label">{t(key)}</div>
                </div>
              ))}
            </div>

            {/* Pillars */}
            <div className="about__pillars reveal">
              {[
                {
                  titleKey: 'about.p1.title',
                  descKey:  'about.p1.desc',
                  icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
                },
                {
                  titleKey: 'about.p2.title',
                  descKey:  'about.p2.desc',
                  icon: <><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></>,
                },
                {
                  titleKey: 'about.p3.title',
                  descKey:  'about.p3.desc',
                  icon: <path d="M9 18h6M12 2v1M12 21v1M4.22 4.22l.71.71M19.07 4.22l-.71.71M1 12h1M22 12h1M4.22 19.78l.71-.71M19.07 19.78l-.71-.71M12 6a6 6 0 010 12 6 6 0 010-12z" />,
                },
                {
                  titleKey: 'about.p4.title',
                  descKey:  'about.p4.desc',
                  icon: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></>,
                },
              ].map(({ titleKey, descKey, icon }) => (
                <div className="pillar-card" key={titleKey}>
                  <div className="pillar-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      {icon}
                    </svg>
                  </div>
                  <h4 className="pillar-title">{t(titleKey)}</h4>
                  <p className="pillar-desc">{t(descKey)}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="about__cta reveal">
              <Link to="/products" className="link-arrow">
                <span>{t('about.cta')}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
