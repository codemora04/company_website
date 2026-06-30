import { Link } from 'react-router-dom'
import { useI18n } from '../context/I18nContext'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer>
      {/* CTA Banner */}
      <div className="footer__banner-wrap">
        <div className="container">
          <div className="footer__banner">
            <div>
              <h3 className="footer__banner-title">{t('footer.banner.title')}</h3>
              <p className="footer__banner-sub">{t('footer.banner.sub')}</p>
            </div>
            <Link to="/#contact" className="btn btn--light">{t('footer.banner.btn')}</Link>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="footer__main">
        <div className="container">
          <div className="footer__grid">

            {/* Brand column */}
            <div>
              <Link to="/" className="footer__logo" aria-label="Baltimar">
                <img src="/images/logo3.jpg" alt="Baltimar" />
              </Link>
              <p className="footer__about">{t('footer.about')}</p>
              <div className="footer__socials">
                <a href="#" className="footer__social" aria-label="Site web">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                </a>
                <a href="#" className="footer__social" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                    <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation column */}
            <div>
              <h4 className="footer__col-title">{t('footer.nav')}</h4>
              <ul className="footer__col-list">
                <li><Link to="/">{t('nav.home')}</Link></li>
                <li><Link to="/about">{t('nav.about')}</Link></li>
                <li><Link to="/products">{t('nav.products')}</Link></li>
                <li><Link to="/#contact">{t('footer.contact')}</Link></li>
              </ul>
            </div>

            {/* Applications column */}
            <div>
              <h4 className="footer__col-title">{t('footer.apps')}</h4>
              <ul className="footer__col-list">
                <li><Link to="/application/boulangerie">{t('footer.app.boul')}</Link></li>
                <li><Link to="/application/confiserie">{t('footer.app.conf')}</Link></li>
                <li><Link to="/application/laitier">{t('footer.app.lait')}</Link></li>
                <li><Link to="/application/friture">{t('footer.app.frit')}</Link></li>
                <li><Link to="/application/conserveries">{t('footer.app.cons')}</Link></li>
                <li><Link to="/application/nonalimentaire">{t('footer.app.noal')}</Link></li>
              </ul>
            </div>

            {/* Contact column */}
            <div>
              <h4 className="footer__col-title">{t('footer.contact')}</h4>
              <ul className="footer__contact-list">
                <li className="footer__contact-item">
                  <div className="footer__contact-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <span className="footer__contact-text">Z.I Sahel-Had Soualem (Route Casa El Jadida) B.P 99 — Morocco</span>
                </li>
                <li className="footer__contact-item">
                  <div className="footer__contact-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <span className="footer__contact-text">+212 5XX XX XX XX</span>
                </li>
                <li className="footer__contact-item">
                  <div className="footer__contact-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <span className="footer__contact-text">contact@baltimar.ma</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container">
        <div className="footer__bottom">
          <p className="footer__copy">{t('footer.copy')}</p>
          <div className="footer__legal">
            <a href="#">{t('footer.privacy')}</a>
            <a href="#">{t('footer.legal')}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
