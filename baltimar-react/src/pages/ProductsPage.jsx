import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'
import useScrollReveal from '../hooks/useScrollReveal'
import applications from '../data/applications'

export default function ProductsPage() {
  useScrollReveal()
  const { t, tHTML } = useI18n()

  return (
    <>
      {/* ── Page header ──────────────────────────────────────── */}
      <section className="catalogue-section catalogue-section--header-only">
        <div className="container">
          <div className="catalogue__header reveal">
            <span className="badge badge--dark">
              <span className="badge-dot" /><span>{t('prod.badge')}</span>
            </span>
            <h1 className="catalogue__title" dangerouslySetInnerHTML={{ __html: tHTML('prod.title') }} />
            <p className="catalogue__sub">{t('prod.sub')}</p>
          </div>
        </div>
      </section>

      {/* ── Applications card grid ────────────────────────────── */}
      <section className="app-showcase">
        <div className="container">
          <div className="app-showcase__grid">
            {Object.entries(applications).map(([key, app], i) => (
              <Link
                to={`/application/${key}`}
                className="app-showcase-card reveal"
                key={key}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="app-showcase-card__img-wrap">
                  <img src={app.img} alt={app.title} className="app-showcase-card__img" />
                </div>
                <div className="app-showcase-card__info">
                  <h3 className="app-showcase-card__title">{app.title}</h3>
                  <div className="app-showcase-card__cta">
                    <span>En savoir plus</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
