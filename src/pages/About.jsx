import { Link } from 'react-router-dom';
import { useT } from '../i18n/useT.js';
import { contact } from '../data/site.js';

// Engrenage décoratif (SVG), identique à celui de l'accueil.
function Gear({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="13" strokeDasharray="7 6" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  );
}

export default function About() {
  const { lang, t } = useT();
  const a = t.about;

  return (
    <>
      {/* En-tête sombre */}
      <section className="about-hero">
        <div className="speed-lines" aria-hidden="true" />
        <Gear className="gear about-gear" />
        <div className="container about-hero-inner">
          <div className="about-hero-copy">
            <h1 className="anim-up d1">{a.title}</h1>
            <p className="anim-up d2">{a.p1}</p>
          </div>
          <div className="about-badge anim-up d3" aria-hidden="true">
            <img src="/logo.jpg" alt="" />
          </div>
        </div>
        <div className="hero-bar" aria-hidden="true" />
      </section>

      {/* Mission */}
      <section className="container about-mission-wrap">
        <div className="about-mission reveal">
          <p>{a.p2}</p>
        </div>
      </section>

      {/* Valeurs */}
      <section className="container section about-values">
        <span className="eyebrow reveal">{a.valuesTitle}</span>
        <h2 className="reveal">{a.valuesTitle}</h2>
        <div className="value-grid">
          {a.values.map((v, i) => (
            <article key={v} className={`value-card reveal ${i % 2 ? 'is-red' : ''}`}>
              <h3>{v}</h3>
              <p>{a.valuesText[i]}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Invitation finale */}
      <section className="about-cta">
        <div className="container about-cta-inner reveal">
          <h2>{t.contact.title}</h2>
          <p>{contact.address[lang]}</p>
          <Link to={`/${lang}/contact`} className="btn btn-primary"><span>{t.home.ctaContact}</span></Link>
        </div>
      </section>
    </>
  );
}