# Artichaut Front

Application frontend construite avec Nuxt 4 et Vue 3.

## Prérequis

- Node.js 22+
- pnpm

## Installation

```bash
pnpm install
```

## Développement

Lancer le serveur de développement sur `http://localhost:3000` :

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

## Stack technique

- **Nuxt 4** - Framework Vue fullstack
- **Vue 3** - Framework JavaScript
- **TypeScript** - Typage statique
- **pnpm** - Gestionnaire de paquets
