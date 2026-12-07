# Freebies — La carte de tout ce qui est gratuit autour de toi

Application web interactive Next.js (App Router + TypeScript + Tailwind CSS) conçue à partir de la présentation **Freebies** (`03 · LA SOLUTION`).

## Fonctionnalités principales

- **01 · La carte en direct** : Carte vectorielle interactive par quartier (`Paris 9e`, `Paris 11e`, `Le Marais`), recherche par mot-clé, filtres par catégorie (`Échantillons`, `Pop-ups & Café`, `Musées & Culture`, `Dégustations`), heure de fin et stock restant en direct.
- **02 · Je le demande, en un clic** : Flux de demande explicite conforme à la loi AGEC avec génération immédiate d'un **Pass Freebie** (code + QR Code SVG) et gestion dans **Mes demandes**.
- **03 · Un profil qui te ressemble** : Personnalisation du quartier, du type de peau, des centres d'intérêt et du rayon de marche avec mise à jour instantanée des recommandations (`Pour toi`).

## Développement local

```bash
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

Vérification complète avant déploiement :

```bash
npx tsc --noEmit && npm run lint && npm run build
```

## Pousser sur un nouveau dépôt GitHub

1. Créez un **nouveau dépôt vide** sur [github.com/new](https://github.com/new) (ex. `freebies-app`, sans README ni `.gitignore`).
2. Remplacez le remote actuel vers le nouveau dépôt et poussez :

```bash
git remote set-url origin https://github.com/VOTRE_COMPTE/freebies-app.git
git add -A
git commit -m "feat: create Freebies web application"
git push -u origin main
```

## Déploiement sur Vercel

1. Connectez-vous sur [vercel.com](https://vercel.com) avec votre compte GitHub.
2. Cliquez sur **Add New… → Project** et importez votre nouveau dépôt `freebies-app`.
3. Conservez les réglages détectés automatiquement (`Framework Preset: Next.js`, `Build Command: next build`).
4. Cliquez sur **Deploy** : chaque `git push` sur `main` déclenchera automatiquement un nouveau déploiement.
