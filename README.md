# Artichaut Front

Application frontend construite avec Vue 3 et Vite.

## Prérequis

- Node.js 22+
- pnpm

## Installation

```bash
pnpm install
```

## Développement

Lancer le serveur de développement sur `http://localhost:5173` :

```bash
pnpm dev
```

## Production

Build de l'application :

```bash
pnpm build
```

Prévisualiser le build :

```bash
pnpm preview
```

## Docker

Build et lancement avec Docker :

```bash
docker build -t artichaut-front .
docker run -p 80:80 artichaut-front
```

## Test

Lancer les test de playwright :

```bash
pnpm testUi
```

## Stack technique

- **Vue 3** - Framework JavaScript
- **Vite** - Bundler et serveur de développement
- **TypeScript** - Typage statique
- **pnpm** - Gestionnaire de paquets
