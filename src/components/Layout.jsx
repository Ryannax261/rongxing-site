import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useT, LANGS } from '../i18n/useT.js';
import { contact } from '../data/site.js';

function LanguageSwitcher({ lang, t }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Remplace le préfixe de langue dans l'URL courante.
  const switchTo = (newLang) => {
    const rest = location.pathname.replace(/^\/(fr|mg)/, '');
    navigate(`/${newLang}${rest || ''}`);
  };

  return (
    <div className="lang-switch" role="group" aria-label={t.langSwitch}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          className={l === lang ? 'active' : ''}
          onClick={() => switchTo(l)}
          aria-pressed={l === lang}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Layout() {
  const { lang, t } = useT();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Révèle les éléments .reveal au défilement (CSS + IntersectionObserver, sans bibliothèque).
  useEffect(() => {
    setOpen(false);
    document.documentElement.classList.add('js-reveal');
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, [location.pathname]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{contact.address[lang]}</span>
          <span>
            <a href={`tel:${contact.phoneTel}`}>{contact.phone}</a>
            <span className="topbar-sep" />
            {t.hours}
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link to={`/${lang}`} className="logo" onClick={() => setOpen(false)}>
            <img src="/logo.jpg" alt={t.brand} className="logo-img" />
            <span>
              <strong>{t.brand}</strong>
              <small>{t.tagline}</small>
            </span>
          </Link>

          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>

          <nav className={`main-nav ${open ? 'open' : ''}`}>
            <NavLink to={`/${lang}`} end onClick={() => setOpen(false)}>{t.nav.home}</NavLink>
            <NavLink to={`/${lang}/products`} onClick={() => setOpen(false)}>{t.nav.products}</NavLink>
            <NavLink to={`/${lang}/about`} onClick={() => setOpen(false)}>{t.nav.about}</NavLink>
            <NavLink to={`/${lang}/contact`} onClick={() => setOpen(false)}>{t.nav.contact}</NavLink>
            <LanguageSwitcher lang={lang} t={t} />
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src="/logo.jpg" alt={t.brand} className="footer-logo" />
            <strong>{t.brand}</strong>
            <p className="footer-tag">{t.tagline}</p>
            <p className="footer-desc">{t.home.heroText}</p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.navTitle}</h4>
            <ul>
              <li><Link to={`/${lang}`}>{t.nav.home}</Link></li>
              <li><Link to={`/${lang}/products`}>{t.nav.products}</Link></li>
              <li><Link to={`/${lang}/about`}>{t.nav.about}</Link></li>
              <li><Link to={`/${lang}/contact`}>{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.contactTitle}</h4>
            <p>{contact.address[lang]}</p>
            <p><a href={`tel:${contact.phoneTel}`}>{contact.phone}</a></p>
            <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
            <p><a href={contact.website} target="_blank" rel="noreferrer">rongxing.mg</a></p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.hoursTitle}</h4>
            <p>{t.contact.hoursText}</p>
            <p>{t.hours}</p>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} {t.brand}. {t.footer.rights}
        </div>
      </footer>
    </>
  );
}