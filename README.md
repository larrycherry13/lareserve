# La Réserve — Site web vitrine

Site web pour La Réserve, épicerie fine artisanale au 994, 3e Avenue, Vieux-Limoilou, Québec.

## Lancer le projet en local

### Prérequis
- [Node.js](https://nodejs.org/) version 18 ou plus récente

### Installation
```bash
cd LaReserve
npm install
npm run dev
```

Le site s'ouvre à l'adresse : `http://localhost:5173`

---

## Modifier les textes et informations

**Tout le contenu textuel est centralisé dans un seul fichier :**

👉 `src/content.js`

Ce fichier contient :
- Les infos de la boutique (adresse, téléphone, horaires)
- Les textes de chaque section
- La liste des catégories de fromages, charcuteries, produits

### Modifier les horaires
Dans `src/content.js`, cherchez `export const horaires` :
```js
{ jour: "Vendredi", heures: "10h30 – 18h00" },
```
Modifiez la valeur de `heures` selon vos besoins.

### Modifier l'adresse ou le téléphone
Dans `src/content.js`, cherchez `export const siteInfo` et mettez à jour les champs.

---

## Remplacer les images placeholder

Le site utilise des illustrations SVG à la place des photos. Pour insérer de vraies photos :

### Dans la section Hero (fond de la vitrine)
Dans `src/components/Hero.jsx`, remplacez le composant `<VitrineSVG />` par :
```jsx
<img
  src="/images/devanture-boutique.jpg"
  alt="Intérieur de La Réserve — épicerie fine au Vieux-Limoilou"
  className="hero__vitrine-svg"
  loading="eager"
/>
```

### Dans les autres sections
Cherchez les commentaires `/* IMAGE: ... */` dans les fichiers de composants — ils indiquent l'emplacement idéal pour vos photos.

### Noms de fichiers recommandés
Placez vos photos dans `public/images/` :
- `devanture-boutique.jpg` — façade extérieure
- `fromages-plateau.jpg` — plateau de fromages
- `charcuteries-planche.jpg` — planche de charcuteries
- `epicerie-etageres.jpg` — vue des étagères
- `equipe-boutique.jpg` — l'équipe en boutique

**Format recommandé :** JPEG, max 1200px de large, optimisé pour le web (80% qualité).

---

## Activer la carte Google Maps

Dans `src/components/InfosPratiques.jsx`, cherchez le commentaire `CARTE GOOGLE MAPS`.

Remplacez le `<div className="infos__carte-placeholder">` par :
```jsx
<iframe
  src="VOTRE_URL_GOOGLE_MAPS_EMBED"
  width="100%"
  height="300"
  style={{ border: 0, borderRadius: '12px' }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="La Réserve sur Google Maps"
/>
```

Pour obtenir l'URL d'embed Google Maps :
1. Allez sur Google Maps, cherchez "La Réserve 994 3e Avenue Québec"
2. Cliquez "Partager" → "Intégrer une carte"
3. Copiez l'URL qui commence par `https://www.google.com/maps/embed?...`

---

## Déployer le site

### Build de production
```bash
npm run build
```
Les fichiers sont générés dans le dossier `dist/`.

### Déploiement sur Netlify (recommandé, gratuit)
1. Créez un compte sur [netlify.com](https://www.netlify.com)
2. Faites glisser le dossier `dist/` dans la zone de dépôt Netlify
3. Votre site est en ligne en 30 secondes

### Déploiement sur Vercel
```bash
npm install -g vercel
vercel --prod
```

### Hébergement statique simple (cPanel, O2Switch, etc.)
Uploadez le contenu du dossier `dist/` à la racine de votre hébergement via FTP.

---

## Structure des fichiers

```
LaReserve/
├── public/
│   ├── favicon.svg          # Icône du site
│   └── images/              # Vos photos (à créer)
├── src/
│   ├── content.js           ← MODIFIER ICI pour les textes
│   ├── App.jsx              # Composant racine
│   ├── main.jsx             # Point d'entrée React
│   ├── styles/
│   │   ├── global.css       # Variables et styles de base
│   │   └── app.css          # Styles de l'application
│   └── components/
│       ├── Header.jsx/.css  # Navigation
│       ├── Hero.jsx/.css    # Section d'accueil avec vitrine
│       ├── Fromages.jsx/.css # Planche de fromages interactive
│       ├── Charcuteries.jsx/.css # Planche de charcuteries
│       ├── EpicerieFine.jsx/.css # Étagère défilante
│       ├── Tartinades.jsx/.css   # Animation couteau
│       ├── NotreHistoire.jsx/.css # Section histoire
│       └── InfosPratiques.jsx/.css # Horaires, carte, contact
├── index.html
├── vite.config.js
└── package.json
```

---

## Personnalisation visuelle

Les couleurs, polices et espacements sont définis dans `src/styles/global.css` sous `:root { }`.

Couleurs principales modifiables :
- `--creme` : fond principal
- `--brun-bois` : brun principal des boutons
- `--or` : accents dorés
- `--olive` : fond de la section Histoire
- `--bordeaux` : accent charcuterie
