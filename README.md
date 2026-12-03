# Site vitrine Rong Xing (React + Vite)

Site multi-pages en **français** et en **malagasy**.

## Lancer en local

```bash
npm install
npm run dev        # développement : http://localhost:5173
npm run build      # production : fichiers dans /dist
npm run preview    # tester la version de production
```

## Pages

| Page      | FR                 | MG                  |
|-----------|--------------------|---------------------|
| Accueil   | `/fr`              | `/mg`               |
| Produits  | `/fr/products`     | `/mg/products`      |
| À propos  | `/fr/about`        | `/mg/about`         |
| Contact   | `/fr/contact`      | `/mg/contact`       |

Le bouton FR / MG (en haut à droite) change la langue en gardant la page courante.

## Où modifier le contenu

- `src/i18n/translations.js` : tous les textes, en FR et en MG.
- `src/data/site.js` : téléphone, e-mail, adresse, lien Facebook, lien de carte.
- `src/pages/Products.jsx` : catégories de produits (ajoutez des photos si vous en avez).
- `src/styles.css` : couleurs (variables en haut du fichier).
- `public/favicon.svg` : icône de l'onglet.

## Points à vérifier avant mise en ligne

1. **Traductions malagasy** : proposées par nos soins, à faire relire par un locuteur natif.
2. **Logo** : le logo officiel n'est pas inclus. Remplacez le badge « RX » (`Layout.jsx`, `Home.jsx`) par votre logo.
3. **Formulaire de contact** : il ouvre un e-mail pré-rempli. Pour recevoir les messages directement, il faudra un service (Formspree, EmailJS ou un backend).
4. **Prix** : aucun prix n'est affiché ; le site invite à demander le prix.
5. **Carte** : le lien ouvre une recherche Google Maps sur l'adresse ; remplacez-le par le lien exact de votre magasin.

## Hébergement

Le site est statique. Vous pouvez le déployer gratuitement sur Netlify, Vercel ou GitHub Pages en envoyant le dossier `dist/`.
Sur Netlify ou Vercel, ajoutez une règle de redirection vers `index.html` pour que les pages se rechargent correctement (le routage est côté client).
