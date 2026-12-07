# Le Bestiaire du Lac Noir

- **Application en ligne :** https://bestiare.netlify.app/
- **Dépôt :** https://github.com/maamriislamjr-sketch/bestiaire
- **Code complet en un fichier :** [repomix-output.xml](repomix-output.xml)

## Fonctionnalités

- **Écran 1, le bestiaire** (`/#/`) : les cartes des créatures, un bouton favori et un bouton bannir sur chacune.
- **Résumé des favoris** : la liste, le nombre de favoris, le total des PV, le total des attaques et l'attaque moyenne.
- **Écran 2, l'invocation** (`/#/invoquer`) : un formulaire avec les règles du cahier des charges et un message d'erreur sous chaque champ.
- **Mémoire durable** : favoris, créatures bannies et invoquées restent après un rechargement.

## Lancer le projet

```sh
npm install
npm run dev      # serveur de développement
npm run build    # fichiers de production dans dist/
```

## Technologies

- Vue 3, Composition API, composants `.vue` avec `<script setup>`
- Vite (création du projet, développement, build minifié)
- Pinia pour le store, avec `pinia-plugin-persistedstate` pour la sauvegarde
- Vue Router en mode hash, vues chargées à la demande
- Tailwind CSS 4
- Mise en ligne automatique : Netlify, relié à la branche `main` de GitHub

## Structure

```
src/
├── main.js                  # crée l'app, installe Pinia (+ plugin) et le routeur
├── main.css                 # Tailwind, couleurs et polices du template
├── App.vue                  # en-tête, zone de la vue, pied de page
├── router/index.js          # les 2 routes
├── stores/bestiary.js       # useBestiaryStore : données, calculs, actions, sauvegarde
├── views/
│   ├── BestiaryView.vue     # écran 1 (mise en page)
│   └── InvocationView.vue   # écran 2 (mise en page)
└── components/
    ├── AppHeader.vue        # titre et navigation
    ├── AppFooter.vue        # pied de page
    ├── CreaturesList.vue    # lit les créatures, une carte par créature
    ├── CreatureCard.vue     # une créature, boutons favori et bannir
    ├── FavoritesAside.vue   # résumé des favoris
    └── InvocationForm.vue   # saisie, validation, ajout
```

## Choix techniques

- **Le store** contient une seule donnée, `creatures`. Tout le reste (favoris, totaux, moyenne) est calculé avec `computed`, donc toujours juste.
- **`isFavorite` est rangé dans chaque créature** : bannir une créature retire aussi son favori, sans liste à synchroniser.
- **Une seule prop** : la créature, de `CreaturesList` vers `CreatureCard`. Les composants lisent le store directement et appellent ses actions. Aucun événement ne remonte vers un parent.
- **Identifiant d'une créature invoquée** : le plus grand id existant + 1, donc jamais deux fois le même id en même temps.
- **Mode hash** : le serveur reçoit toujours `index.html`, donc un rechargement sur l'écran 2 fonctionne sur Netlify.
- **Chargement à la demande** : chaque vue a son propre fichier après le build. Le formulaire n'est téléchargé qu'à la première visite de l'écran 2.
- **Sauvegarde avec le plugin de Pinia** (clé `bestiaire-v1`) : seule la liste des créatures est sauvegardée. Si la sauvegarde est vide ou invalide, l'application repart des créatures de départ.
