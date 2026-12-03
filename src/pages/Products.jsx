import { Link } from 'react-router-dom';
import { useT } from '../i18n/useT.js';
import { useState } from 'react';

// Catalogue : nom, visuel (public/products) et catégorie (filter, brake, elec, acc, engine).
const products = [
  { name: "Filtre à air lavable KYMCO GP", img: '/products/1.jpg', cat: 'filter' },
  { name: "Filtre à huile PGO Tigra (embout à ressort)", img: '/products/2.jpg', cat: 'filter' },
  { name: "Tendeur chaîne distributeur 5ML", img: '/products/3.jpg', cat: 'engine' },
  { name: "Arbre à cames G5", img: '/products/4.jpg', cat: 'engine' },
  { name: "Arbre à cames 5ML Cygnus", img: '/products/5.jpg', cat: 'engine' },
  { name: "Filtre à huile PGO Tigra (embout caoutchouc)", img: '/products/6.jpg', cat: 'filter' },
  { name: "Cerveau de frein GY6-125", img: '/products/7.jpg', cat: 'brake' },
  { name: "Segments de piston", img: '/products/8.jpg', cat: 'engine' },
  { name: "Plaquettes de frein CBF150", img: '/products/9.jpg', cat: 'brake' },
  { name: "Arrache volant magnétique GY6", img: '/products/10.jpg', cat: 'acc' },
  { name: "Disque de frein JOG 90 (Yamaha)", img: '/products/11.jpg', cat: 'brake' },
  { name: "Disque de frein JR 100 GM (KYMCO)", img: '/products/12.jpg', cat: 'brake' },
  { name: "Disque de frein JR 100 PM (KYMCO)", img: '/products/13.jpg', cat: 'brake' },
  { name: "Disque de frein G5 / 10 (KYMCO)", img: '/products/14.jpg', cat: 'brake' },
  { name: "Disque de frein XL 125 avant", img: '/products/15.jpg', cat: 'brake' },
  { name: "Disque de frein JR 100 / BM (KYMCO / Boxer)", img: '/products/16.jpg', cat: 'brake' },
  { name: "Disque de frein Cygnus (Yamaha)", img: '/products/17.jpg', cat: 'brake' },
  { name: "Clé Bendix", img: '/products/18.jpg', cat: 'elec' },
  { name: "Rampe à roulette PGO 150", img: '/products/19.jpg', cat: 'acc' },
  { name: "Coupe-chaîne", img: '/products/20.jpg', cat: 'acc' },
  { name: "Kit frein hydraulique", img: '/products/21.jpg', cat: 'brake' },
  { name: "Masques moto (modèles Honeycomb)", img: '/products/22.jpg', cat: 'acc' },
  { name: "Filtre à air 5ML (Yamaha Cygnus 125)", img: '/products/23.jpg', cat: 'filter' },
  { name: "Filtre à air ACB 125", img: '/products/24.jpg', cat: 'filter' },
  { name: "Filtre à air G5 (KYMCO GP 125 / 150)", img: '/products/25.jpg', cat: 'filter' },
  { name: "Filtre à air RS100", img: '/products/26.jpg', cat: 'filter' },
  { name: "Filtre à air VJR / MANY", img: '/products/27.jpg', cat: 'filter' },
  { name: "Pompe à huile BM 150", img: '/products/28.jpg', cat: 'engine' },
  { name: "Flasque fixe du variateur", img: '/products/29.jpg', cat: 'engine' },
  { name: "Flasque 5ML", img: '/products/30.jpg', cat: 'engine' },
  { name: "Variateur kit complet (KYMCO GP)", img: '/products/31.jpg', cat: 'engine' },
  { name: "Dégrippant", img: '/products/32.jpg', cat: 'acc' },
  { name: "Nettoyant carburateur (Clean Carb)", img: '/products/33.jpg', cat: 'acc' },
  { name: "Garde-boue avant ACB 125", img: '/products/34.jpg', cat: 'acc' },
  { name: "Rétroviseur KYMCO", img: '/products/35.jpg', cat: 'acc' },
  { name: "Rétroviseurs carbone", img: '/products/36.jpg', cat: 'acc' },
  { name: "Arbre à cames YBR 125", img: '/products/37.jpg', cat: 'engine' },
  { name: "Arbre à cames G4", img: '/products/38.jpg', cat: 'engine' },
  { name: "Arbre à cames XL 150 L", img: '/products/39.jpg', cat: 'engine' },
  { name: "Arbre à cames ACB 125", img: '/products/40.jpg', cat: 'engine' },
  { name: "Tendeur chaîne KYMCO", img: '/products/41.jpg', cat: 'engine' },
  { name: "Filtre à huile BM 150", img: '/products/42.jpg', cat: 'filter' },
  { name: "Pignon Rong Xing", img: '/products/43.jpg', cat: 'engine' },
  { name: "Cloches d'embrayage", img: '/products/44.jpg', cat: 'engine' },
  { name: "Carénages neufs CRUX", img: '/products/45.jpg', cat: 'acc' },
  { name: "Casque moto Rong Xing", img: '/products/46.jpg', cat: 'acc' },
  { name: "Pose-pied", img: '/products/47.jpg', cat: 'acc' },
  { name: "Culasse", img: '/products/48.jpg', cat: 'engine' },
  { name: "Parahuile", img: '/products/49.jpg', cat: 'engine' },
  { name: "Pneus moto", img: '/products/50.jpg', cat: 'acc' },
  { name: "Phare LED double halo", img: '/products/51.jpg', cat: 'elec' },
  { name: "Phare LED 6 optiques", img: '/products/52.jpg', cat: 'elec' },
  { name: "Phare LED 3 optiques", img: '/products/53.jpg', cat: 'elec' },
  { name: "Phare LED Hibou", img: '/products/54.jpg', cat: 'elec' },
  { name: "Mini phare LED double optique", img: '/products/55.jpg', cat: 'elec' },
  { name: "Phare LED casque (5 couleurs)", img: '/products/56.jpg', cat: 'elec' },
  { name: "Rampe LED 4 optiques", img: '/products/57.jpg', cat: 'engine' },
  { name: "Contacteur à clé", img: '/products/58.jpg', cat: 'elec' },
  { name: "Kit serrures (bouchon de réservoir et clés)", img: '/products/59.jpg', cat: 'elec' },
  { name: "Bougies Rong Xing", img: '/products/60.jpg', cat: 'elec' },
  { name: "Tamis pour moto", img: '/products/61.jpg', cat: 'filter' },
  { name: "Galets de variateur", img: '/products/62.jpg', cat: 'acc' },
  { name: "Courroie Michelin", img: '/products/63.jpg', cat: 'acc' },
  { name: "Ralonge gros disque", img: '/products/64.jpg', cat: 'brake' },
  { name: "Tableau de bord HJ 125", img: '/products/65.jpg', cat: 'elec' },
  { name: "Ampoule LED bulb", img: '/products/66.jpg', cat: 'elec' },
  { name: "Manette hydraulique", img: '/products/67.jpg', cat: 'brake' },
  { name: "Chemise complet", img: '/products/68.jpg', cat: 'engine' },
  { name: "Piston CRUX 110 / PRAN 125", img: '/products/69.jpg', cat: 'engine' },
  { name: "Aile Honda ACB 110", img: '/products/70.jpg', cat: 'engine' },
  { name: "Anti-bruit variateur BWS 100", img: '/products/71.jpg', cat: 'acc' },
  { name: "Rondelles et vis aluminium argentées", img: '/products/72.jpg', cat: 'acc' },
  { name: "Rondelles et vis aluminium dorées", img: '/products/73.jpg', cat: 'acc' },
  { name: "Pose-pied HJ 125", img: '/products/74.jpg', cat: 'acc' }
];

export default function Products() {
  const { t, lang } = useT();
  const p = t.products;
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? products : products.filter((x) => x.cat === active);

  return (
    <>
      <section className="container section prod-head">
        <span className="eyebrow reveal">{p.title}</span>
        <h1 className="reveal">{p.title}</h1>
        <p className="prod-intro reveal">{p.intro}</p>
        <div className="chips reveal" role="tablist">
          {p.filters.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={active === f.key}
              className={'chip' + (active === f.key ? ' is-on' : '')}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="prod-count">{visible.length} / {products.length}</p>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <div className="prod-grid">
          {visible.map((x, i) => (
            <article className="prod-card" key={x.name} style={{ animationDelay: `${(i % 8) * 50}ms` }}>
              <div className="prod-img">
                <img src={x.img} alt={x.name} loading="lazy" />
                <span className="prod-num">{String(products.indexOf(x) + 1).padStart(2, '0')}</span>
              </div>
              <div className="prod-body">
                <h3>{x.name}</h3>
                <Link to={`/${lang}/contact`} className="link-arrow">{p.askPrice}</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}