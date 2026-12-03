import { Link } from 'react-router-dom';
import { useT } from '../i18n/useT.js';
import { contact } from '../data/site.js';

// Engrenage décoratif (SVG) : tourne lentement dans le hero.
function Gear({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="13" strokeDasharray="7 6" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export default function Home() {
  const { lang, t } = useT();
  const h = t.home;

  return (
    <>
      <section className="hero" style={{ backgroundImage: "url('/hero-banner.jpg')" }}>
        <div className="speed-lines" aria-hidden="true" />
        <Gear className="gear gear-1" />
        <Gear className="gear gear-2" />
        <div className="container hero-inner">
          <h1 className="anim-up d2">{h.heroTitle}</h1>
          <p className="hero-text anim-up d3">{h.heroText}</p>
          <div className="hero-actions anim-up d4">
            <Link to={`/${lang}/products`} className="btn btn-primary"><span>{h.ctaProducts}</span></Link>
            <Link to={`/${lang}/contact`} className="btn btn-ghost"><span>{h.ctaContact}</span></Link>
          </div>
        </div>

        <a href="#suite" className="scroll-hint" aria-label={h.scrollHint}>
          <span className="mouse"><span className="wheel-dot" /></span>
          <span className="scroll-text">{h.scrollHint}</span>
        </a>

        <div className="hero-bar" aria-hidden="true" />
      </section>

      <section className="stats" id="suite">
        <div className="container stats-grid">
          {h.stats.map((s) => (
            <div key={s.label} className="stat reveal">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <span className="eyebrow reveal">{h.whyTag}</span>
        <h2 className="reveal">{h.whyTitle}</h2>
        <div className="grid-3">
          {h.why.map((item, i) => (
            <div className={`card reveal ${i % 2 ? 'accent' : ''}`} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="band">
        <span className="band-ghost" aria-hidden="true">RONG XING</span>
        <Gear className="gear band-gear" />
        <div className="container band-inner">
          <div className="band-copy">
            <span className="eyebrow reveal">{h.brandsTag}</span>
            <h2 className="reveal">{h.brandsTitle}</h2>
            <p className="reveal">{h.brandsText}</p>
          </div>
          <ul className="brand-plates">
            {['YAMAHA', 'PGO ', 'VGR', 'KYMCO'].map((name) => (
              <li key={name} className="plate reveal"><span>{name}</span></li>
            ))}
            <li className="plate plate-more reveal"><span>{h.brandsMore}</span></li>
          </ul>
        </div>
        <div className="checker" aria-hidden="true" />
      </section>

      <section className="newsletter">
        <div className="speed-lines" aria-hidden="true" />
        <Gear className="gear news-gear" />
        <div className="container reveal">
          <div className="news-panel">
            <span className="news-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path fill="currentColor" d="M14 8.5V6.9c0-.7.5-.9.9-.9h2.2V2.5h-3C11 2.5 9.6 4.4 9.6 6.6v1.9H7v3.6h2.6V21.5H14v-9.4h2.9l.4-3.6H14z" /></svg>
              <i className="news-ping" />
            </span>
            <div className="news-copy">
              <h2>{h.newsTitle}</h2>
              <p>{h.newsText}</p>
            </div>
            <a href={contact.facebook} target="_blank" rel="noreferrer" className="btn btn-primary"><span>{h.newsBtn}</span></a>
          </div>
        </div>
      </section>
    </>
  );
}