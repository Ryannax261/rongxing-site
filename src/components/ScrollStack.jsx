import { useEffect, useRef, useState } from 'react';

// Cartes empilées en 3D qui défilent avec la page.
// Chaque carte se place selon la progression du défilement ; la liste à gauche permet d'aller directement à un produit.
export default function ScrollStack({ items, scrollLabel }) {
  const outer = useRef(null);
  const [p, setP] = useState(0);
  const count = items.length;

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const el = outer.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = -el.getBoundingClientRect().top;
      const k = total > 0 ? Math.min(Math.max(scrolled / total, 0), 1) : 0;
      setP(k * (count - 1));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count]);

  // Fait défiler jusqu'au produit choisi dans la liste.
  const jumpTo = (i) => {
    const el = outer.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (total * i) / (count - 1);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const active = Math.round(p);

  return (
    <div className="stack-outer" ref={outer} style={{ height: `${count * 80}vh` }}>
      <div className="stack-sticky">
        <div className="stack-info">
          <span className="stack-count" aria-hidden="true">
            {String(active + 1).padStart(2, '0')}
          </span>
          <h2 key={active} className="stack-title">{items[active].name}</h2>

          <ol className="stack-index">
            {items.map((item, i) => (
              <li key={`${item.name}-${i}`}>
                <button
                  type="button"
                  className={i === active ? 'on' : ''}
                  onClick={() => jumpTo(i)}
                >
                  <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                  <span>{item.name}</span>
                </button>
              </li>
            ))}
          </ol>

          <a href="#stack-end" className="scroll-hint dark static" aria-label={scrollLabel}>
            <span className="mouse"><span className="wheel-dot" /></span>
            <span className="scroll-text">{scrollLabel}</span>
          </a>
        </div>

        <div className="stack-stage">
          {items.map((item, i) => {
            const d = i - p;
            const ad = Math.min(Math.abs(d), 3);
            const isActive = Math.abs(d) < 0.5;
            const style = {
              transform: `translate(-50%, calc(-50% + ${d * 40}%)) translateZ(${-ad * 170}px) rotateX(${d * -16}deg) scale(${1 - ad * 0.08})`,
              opacity: Math.max(0, 1 - Math.abs(d) * 0.4),
              filter: `blur(${ad * 1.2}px)`,
              zIndex: 100 - Math.round(ad * 10),
            };
            return (
              <figure className={`stack-card ${isActive ? 'is-active' : ''}`} key={`${item.img}-${i}`} style={style}>
                <img src={item.img} alt={item.name} loading="lazy" />
                <figcaption>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {item.name}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <span id="stack-end" />
    </div>
  );
}