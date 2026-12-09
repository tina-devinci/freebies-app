# Freebies Paris

Page d'accueil éditoriale pour découvrir les pop-ups gratuits, drops, événements food, beauté, concerts et merch autour de soi.

## Fonctionnalités

- Slider de cinq événements à la une, avec défilement automatique toutes les cinq secondes.
- Filtres par catégorie et grille responsive des événements.
- Tickets interactifs : la réservation met à jour le stock et le nombre de personnes attendues dans toutes les vues.
- État de réservation conservé en mémoire côté client ; `reserve(eventId)` dans `FreebiesLanding` est le point d'intégration prévu pour une future API.
- Photos optimisées avec `next/image`, polices hébergées par `next/font` et cadre de remplacement si une image est absente.

Les événements de démonstration sont typés dans `src/data/events.ts`. Les cinq photos fournies sont dans `public/images/`.

## Développement

```bash
npm ci
npm run dev
```

Vérifications avant publication :

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Le projet reste une application Next.js App Router. `vercel.json` conserve le framework `nextjs` ; un push sur la branche reliée à Vercel déclenche le déploiement selon les réglages existants du projet.
