# Artichaut Front — Instructions Claude

## Style Vue.js : Options API OBLIGATOIRE

**Toujours utiliser l'Options API** pour tous les composants et vues Vue.js du projet.

```vue
<script lang="ts">
export default {
  components: { ... },
  data() {
    return { ... }
  },
  methods: {
    monAction() { ... }
  },
  computed: {
    maValeur() { ... }
  },
}
</script>
```

Ne jamais utiliser `<script setup>` ni `setup()` dans les composants. La seule exception acceptée est `HomeView.vue` qui existe déjà avec `<script setup>`, mais tout nouveau fichier doit utiliser l'Options API.

---

## Stack technique

- **Framework** : Vue 3 + TypeScript
- **Build** : Vite
- **CSS** : Tailwind CSS avec des classes personnalisées `brand-*` (`brand-primary`, `brand-secondary`, `brand-hover`, `brand-fond`, `brand-light`)
- **Composants UI** : shadcn/vue (dans `src/components/ui/`)
- **State management** : Pinia (`src/stores/`)
- **Routing** : Vue Router (`src/router/index.ts`)
- **HTTP** : Axios via `ApiService.ts`
- **Cookies** : vue3-cookies

---

## Architecture

```
src/
├── assets/           # CSS global, images (logo_artichaut.png, artichaut.jpeg)
├── components/
│   ├── ui/           # Composants shadcn : Button, Input, InputGroup, Textarea
│   └── ConnexionForm.vue
├── router/
│   └── index.ts      # Routes de l'application
├── service/
│   ├── ApiService.ts           # Client Axios avec intercepteurs auth (Bearer token)
│   └── AuthentificationService.ts  # Appel POST /auth/login, stockage cookie token
├── stores/
│   └── authentificationStore.ts    # Pinia : token, role, name, surname, email
└── views/
    ├── HomeView.vue      # Page de connexion (path: /)
    ├── DashboardView.vue # Page post-connexion (path: /dashboard)
    └── AboutView.vue
```

## Store authentification (`useAuthentificationStore`)

État : `token`, `role`, `name`, `surname`, `email`

Actions :
- `login(email, password)` — appelle l'API, stocke token/role/name/surname
- `removeToken()` — vide tout le state

Getter : `isAuthenticate` — `true` si token non vide

## Routing

| Path         | Vue              | Meta                                  | Description               |
|--------------|------------------|---------------------------------------|---------------------------|
| `/`          | HomeView         | —                                     | Formulaire de connexion   |
| `/dashboard` | DashboardView    | requiresAuth, requiresAdmin           | Page accueil post-login   |
| `/about`     | AboutView        | —                                     | Page about                |

Guard `beforeEach` : redirige vers `/` si non authentifié ou rôle hors `['ADMIN', 'SUPER_ADMIN']`.
`RouteMeta` typé via `declare module 'vue-router'` dans `index.ts`.

## ApiService

- `baseURL` depuis `VITE_API_BASE_URL`
- Intercepteur request : ajoute `Authorization: Bearer <token>`
- Intercepteur response : sur 401, `removeToken()` + redirect `/`
