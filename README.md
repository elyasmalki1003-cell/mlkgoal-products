# MLKgoal – Catalogue e‑commerce de maillots de football latino‑américains

Catalogue complet de maillots officiels des plus grands clubs d’Amérique latine, construit avec Next.js 16.1.0 et déployé sur Vercel.

## 📋 Fonctionnalités

- **40+ produits** avec images mockups SVG (pas de copyright)
- **Pages produit individuelles** (`/product/[slug]`) avec galerie, descriptions, tailles, avis
- **Filtres avancés** : pays, club, prix (50‑150€), taille (S‑XXL), type (domicile/extérieur/third)
- **Recherche** avec barre de recherche et autocomplete
- **Pagination** catalogue (12 produits par page)
- **Tri** : popularité, prix croissant/décroissant, nouveauté
- **Design sombre moderne** avec palette `#0f172a` / `#1e293b` et accents amber/orange
- **Responsive mobile‑first** et optimisé pour le e‑commerce
- **SEO** : métadonnées complètes pour chaque produit, Open Graph, Twitter Cards
- **Performance** : images optimisées (WebP/AVIF), build statique, chargement rapide

## 🚀 Déploiement

- **GitHub** : https://github.com/elyasmalki1003-cell/mlkgoal-products
- **Vercel** : https://mlkgoal-products.vercel.app

## 🛠️ Technologies

- **Next.js 16.1.0** (App Router, Static Generation)
- **TypeScript**
- **Tailwind CSS** avec thème personnalisé
- **React Icons** & **Lucide React**
- **GitHub Actions** (prêt pour CI/CD)
- **Vercel** (hébergement et déploiement automatique)

## 📁 Structure

```
mlkgoal-products/
├── app/                    # Pages Next.js (App Router)
│   ├── page.tsx           # Page d’accueil avec catalogue
│   ├── catalog/page.tsx   # Page catalogue dédiée
│   └── product/[slug]/    # Pages produit dynamiques
├── components/            # Composants React réutilisables
│   ├── layout/            # Header, Footer
│   ├── product/           # Carte produit
│   └── catalog/           # Filtres, sidebar
├── lib/                   # Données et utilitaires
│   └── products.ts        # Base de données des 40+ produits
├── public/                # Assets statiques
│   └── products/          # Images SVG des maillots (mockups)
└── scripts/               # Scripts de génération
    └── generate-images.js # Génère les images SVG
```

## 🔧 Installation locale

```bash
# Cloner le dépôt
git clone https://github.com/elyasmalki1003-cell/mlkgoal-products.git
cd mlkgoal-products

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) pour voir le site.

## 📊 Données produits

Les produits sont définis dans `lib/products.ts` et comprennent :

- **8 pays** : Brésil, Argentine, Colombie, Mexique, Uruguay, Chili, Pérou, Équateur
- **32 clubs** avec variantes domicile/extérieur/third
- **Prix** entre 50€ et 150€
- **Tailles** S à XXL
- **Couleurs** basées sur les couleurs officielles des clubs
- **Images** SVG générées automatiquement avec palette sombre

## 📸 Images

Les images sont des **mockups SVG générés automatiquement** (pas de copyright). Chaque image utilise la couleur dominante du club et respecte la charte graphique sombre du site.

## ✅ Checklist des exigences

- [x] 40+ produits avec images mockups
- [x] Pages produit individuelles
- [x] Filtres avancés (pays, club, prix, taille)
- [x] Search bar avec autocomplete
- [x] Pagination catalogue (12 produits/page)
- [x] Tri par popularité, prix, nouveauté
- [x] Design sombre moderne (#0f172a / #1e293b)
- [x] Palette amber/orange (#f59e0b / #f97316)
- [x] UX optimisée e‑commerce
- [x] Mobile‑first responsive
- [x] Configuration Next.js 16.1.0
- [x] Build Next.js réussi
- [ ] Push sur GitHub (nécessite credentials)
- [ ] Déploiement Vercel (nécessite credentials)

## 📄 Licence

Ce projet est une démonstration e‑commerce. Les maillots sont des mockups, les logos et marques sont la propriété de leurs détenteurs respectifs.

---

**Développé avec ❤️ pour MLKgoal.**
