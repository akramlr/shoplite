# ShopLite — Boutique en ligne (React & Redux Toolkit)

Application e-commerce complète réalisée dans le cadre du TP5 React & Redux Toolkit : catalogue artisanal, fiche produit, panier persistant avec code promo, favoris, authentification simulée, tunnel de commande multi-étapes et espace d'administration CRUD.

## Installation et lancement

```bash
npm install
```

Lancer l'API simulée (`json-server` sur le port `3001`) dans un premier terminal :

```bash
npm run api
# Ou avec un délai de 2 s pour tester l'annulation des requêtes :
npm run api:slow
```

Lancer l'application Vite dans un second terminal :

```bash
npm run dev
```

Commandes supplémentaires :

```bash
npm test       # Tests unitaires Vitest (panier, sélecteurs, validations)
npm run lint   # Vérification ESLint
npm run build  # Build de production
```

## Comptes de démonstration

| Rôle | Email | Mot de passe |
| --- | --- | --- |
| Administrateur | `admin@shoplite.ma` | `admin1234` |
| Client | `salma@exemple.ma` | `client1234` |

Codes promo actifs dans `db.json` : `ETUDIANT10` (−10 %), `COOP20` (−20 %).  
Code expiré/inactif : `SOLDES30`.

## Tickets réalisés

- **Sprint 1 — Fondations et catalogue**
  - `SL-101` : Routage complet (`<Layout>`, `<Outlet>`, `NavLink`, `document.title`, scroll-to-top, page 404).
  - `SL-102` : Bibliothèque `components/ui` (15 composants génériques sans Redux ni routeur) + page `/dev/ui`.
  - `SL-103` : Store Redux, `productsSlice`, `createAsyncThunk`, 12 `Skeleton`, grille responsive 1/2/3/4 colonnes, pagination via `X-Total-Count`.
  - `SL-104` : Recherche globale (`SearchBar`), filtres (catégorie, prix, note, en stock) et tri synchronisés dans l'URL (`useSearchParams`), annulation des thunks via `promesse.abort()`.
- **Sprint 2 — Fiche produit et panier**
  - `SL-201` : Galerie avec miniatures, fil d'Ariane cliquable, `QuantitySelector` borné au stock restant, 4 produits similaires, gestion 404 `/produits/9999`.
  - `SL-202` : `cartSlice`, sélecteurs mémorisés `createSelector`, règles métier en centimes entiers et tests unitaires Vitest.
  - `SL-203` : Page `/panier`, `ConfirmDialog` de suppression, thunk `verifierCodePromo`, seuil livraison gratuite.
  - `SL-204` : Badge `CartIcon` (masqué à 0, `99+` au-delà), `CartDrawer` latéral (Échap / clic fond), notifications empilées dans `uiSlice`.
  - `SL-205` : Persistance `localStorage` (`preloadedState` + `store.subscribe`, tolérance JSON corrompu) et favoris (`/favoris` + ajout en lot).
- **Sprint 3 — Compte client et commande**
  - `SL-301` : Inscription et connexion simulées (validation, refus email existant, aucun mot de passe stocké dans Redux ni `localStorage`).
  - `SL-302` : `ProtectedRoute` (mémorisation `state.from`) et `AdminRoute` (toast « Accès réservé »), redirection `/commande` si panier vide.
  - `SL-303` : Tunnel multi-étapes avec `Stepper`, validation livraison (ville, code postal 5 chiffres, téléphone `0[5-7]...`) et paiement simulé (Luhn, expiration future, CVV 3 chiffres, aucune donnée bancaire envoyée/stockée).
  - `SL-304` : Thunk `passerCommande` avec revérification de stock, `POST /orders`, décrémentation `PATCH /products/:id`, vidage du panier et redirection confirmation.
  - `SL-305` : Page `/compte` et historique `/compte/commandes` avec `OrderCard` dépliable et « Commander à nouveau ».
- **Sprint 4 — Administration et finitions**
  - `SL-401` : `ProductTable` triable/filtrable (stock rouge `< 5`), `ProductForm` réutilisable (conversion dirhams → centimes), CRUD complet avec `ConfirmDialog`.
  - `SL-402` : Gestion des commandes (filtre statut, annulation qui restaure le stock) et tableau de bord `/admin` (4 `StatCard` calculés par sélecteurs).
  - `SL-403` : Responsive 375 px (menu burger, panneau filtres mobile), attributs `alt`, focus visible, contrastes WCAG AA, navigation clavier.
  - `SL-404` *(bonus)* : Branche `rtk-query` migrant le catalogue vers `createApi` / `useGetProduitsQuery`.

## Choix techniques

- **Prix en centimes entiers** (`24900` = `249,00 MAD`) pour éviter les bugs d'arrondi flottant ; formatage unique via `Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD" })`.
- **Aucune valeur dérivée stockée dans Redux** : nombre d'articles, sous-total, livraison, remise, total et KPI admin sont tous calculés via `createSelector`.
- **Séparation stricte** : `pages → features → components/ui`. Les composants de `components/ui` n'importent ni Redux ni React Router.
- **Design tokens CSS** : toutes les couleurs, espacements et rayons sont déclarés dans `src/styles/tokens.css` (CSS Modules partout).
- **Flux Redux (« Ajouter au panier »)** : clic sur `ProductCard` → `dispatch(ajouterAuPanier({ produit }))` → `cartSlice` (Immer) met à jour `state.cart.items` → `store.subscribe` persiste dans `localStorage` → `selectNombreArticles` recalcule le badge → `CartIcon` se met à jour.

## Comparaison Thunks manuels vs RTK Query (`SL-404`)

Voir la branche `rtk-query` pour l'implémentation de `productsApi` (`createApi` + `fetchBaseQuery` + `useGetProduitsQuery`).

- **Lignes de code gagnées** : suppression du thunk `fetchProduits`, des flags `statut`/`erreur`, des `extraReducers` et du `useEffect` + `abort()` dans `CatalogPage` (~50 lignes économisées sur le seul catalogue).
- **Gestion du cache** : les résultats sont mis en cache automatiquement par combinaison de filtres/page (`?cat=2&page=1`), rendant le retour arrière instantané.
- **Ce qui devient plus simple** : déduplication des requêtes, annulation automatique, invalidation déclarative via tags (`providesTags` / `invalidatesTags`).
- **Ce qui devient plus opaque** : moins de contrôle explicite sur la forme du state dans Redux DevTools comparé à une slice classique écrite à la main.
