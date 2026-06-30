import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import useScrollReveal from '../hooks/useScrollReveal'
import applications from '../data/applications'
import { bdProducts } from '../data/products'

export default function ApplicationPage() {
  useScrollReveal()
  const { key }   = useParams()
  const { t }     = useI18n()
  const data      = applications[key]

  /* Redirect to products if the key is unknown */
  if (!data) return <Navigate to="/products" replace />

  /* Update page title */
  useEffect(() => {
    document.title = `${data.title} — Baltimar`
    return () => { document.title = 'Baltimar — Excellence en Huiles & Graisses Végétales' }
  }, [data.title])

  const related = bdProducts.filter(p =>
    p.applications.some(a => a.toLowerCase() === data.appName.toLowerCase())
  )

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
            <Link to="/products">{t('app.breadcrumb.products')}</Link>
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
            <span>{data.title}</span>
          </nav>

          <div className="products__header reveal">
            <span className="badge badge--dark">
              <span className="badge-dot" /><span>{t('app.badge')}</span>
            </span>
            <h1 className="products__title">
              <span className="products__title-gradient">{data.title}</span>
            </h1>
            <p className="products__sub">{t('app.page.sub')}</p>
          </div>

          <div className="reveal reveal-delay-1" style={{ marginTop: '1.5rem' }}>
            <Link to="/products" className="btn btn--outline" style={{ width: 'fit-content' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
              <span>{t('app.back')}</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ── Image + Avantages ─────────────────────────────────── */}
      <section style={{ padding: '5rem 0', background: '#fff', position: 'relative' }}>
        <div className="container">
          <div className="app-detail__layout reveal">

            <div className="app-detail__visual">
              <img src={data.img} alt={data.title} className="app-detail__img" />
            </div>

            <div className="app-detail__content">
              <span className="badge badge--dark" style={{ marginBottom: '1.25rem' }}>
                <span className="badge-dot" /><span>{t('app.adv.badge')}</span>
              </span>
              <h2 className="app-detail__section-title">
                Pourquoi choisir Baltimar pour{' '}
                <span className="products__title-gradient">{data.title}</span>&nbsp;?
              </h2>
              <ul className="app-detail__benefits">
                {data.points.map(point => (
                  <li className="app-detail__benefit" key={point}>
                    <svg className="app-detail__benefit-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 7l-11 11-5-5" />
                    </svg>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link to="/#contact" className="btn btn--primary" style={{ marginTop: '2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>{t('app.contact.btn')}</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── Related Products ──────────────────────────────────── */}
      <section style={{ padding: '5rem 0 6rem', background: 'oklch(97% 0.01 160)', position: 'relative' }}>
        <div className="container">

          <div className="reveal">
            <span className="badge badge--dark" style={{ marginBottom: '1.25rem' }}>
              <span className="badge-dot" /><span>{t('app.range.badge')}</span>
            </span>
            <h2 className="app-detail__section-title" style={{ marginBottom: '0.75rem' }}>
              Produits associés à{' '}
              <span className="products__title-gradient">{data.title}</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>
              {t('app.range.sub')}
            </p>
          </div>

          {related.length === 0 ? (
            <div className="app-products-empty">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
              <p>{t('app.empty')}</p>
            </div>
          ) : (
            <div className="app-products-grid">
              {related.map((p, i) => (
                <div
                  className="app-product-card reveal"
                  key={p.produit}
                  style={{ animationDelay: `${i * 0.07}s` }}
                >
                  <div className="app-product-card__icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <div className="app-product-card__body">
                    <h4 className="app-product-card__name">{p.produit}</h4>
                    <div className="app-product-card__metas">
                      <span className="app-product-card__meta">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                        </svg>
                        <span>{p.marque}</span>
                      </span>
                      {p.emballage && (
                        <span className="app-product-card__meta">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                          </svg>
                          <span>Emballage : {p.emballage}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <Link to="/#contact" className="app-product-card__cta">
                    Demander un devis
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>
    </>
  )
}
