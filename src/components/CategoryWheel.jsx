import { useState } from 'react';
import { Link } from 'react-router-dom';

// Roue 3D de catégories : les cartes tournent autour d'un axe, la carte active est mise en avant.
// Si l'image n'est pas en .jpg, on essaie .jpeg.
function tryJpeg(e) {
  const img = e.currentTarget;
  if (!img.dataset.retry) {
    img.dataset.retry = '1';
    img.src = img.src.replace(/\.jpg$/, '.jpeg');
  }
}

export default function CategoryWheel({ items, lang, viewLabel, prevLabel, nextLabel, to, className = '' }) {
  const [active, setActive] = useState(0);
  const n = items.length;
  const step = 360 / n;

  const go = (dir) => setActive((a) => (a + dir + n) % n);

  return (
    <div className={`wheel ${className}`}>
      <div className="wheel-stage">
        <div className="wheel-ring" style={{ transform: `rotateY(${-active * step}deg)` }}>
          {items.map((item, i) => (
            <button
              type="button"
              key={item.name}
              className={`wheel-item ${i === active ? 'is-active' : ''}`}
              style={{ transform: `rotateY(${i * step}deg) translateZ(var(--r))` }}
              onClick={() => setActive(i)}
              aria-label={item.name}
            >
              <img src={item.img} alt={item.name} loading="lazy" onError={tryJpeg} />
            </button>
          ))}
        </div>
      </div>

      <div className="wheel-caption">
        <h3 key={active} className="wheel-title">{items[active].name}</h3>
        <Link to={to || `/${lang}/products`} className="link-arrow">{viewLabel}</Link>
      </div>

      <div className="wheel-controls">
        <button type="button" className="wheel-btn" onClick={() => go(-1)} aria-label={prevLabel}>‹</button>
        <div className="wheel-dots">
          {items.map((item, i) => (
            <button
              type="button"
              key={item.name}
              className={i === active ? 'on' : ''}
              onClick={() => setActive(i)}
              aria-label={item.name}
            />
          ))}
        </div>
        <button type="button" className="wheel-btn" onClick={() => go(1)} aria-label={nextLabel}>›</button>
      </div>
    </div>
  );
}