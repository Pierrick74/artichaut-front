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

Ne jamais utiliser `<script setup>`. En revanche, `setup()` est autorisé à l'intérieur de `export default { ... }` pour initialiser les stores Pinia et les retourner via `return { store }`, afin qu'ils soient accessibles via `this` dans les méthodes et computed. La seule exception pour `<script setup>` est `HomeView.vue` qui existe déjà, mais tout nouveau fichier doit utiliser l'Options API.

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

## Store

les composants passe par des store qui appel des service qui appel l'apiService

## Routing

Guard `beforeEach` : redirige vers `/` si non authentifié ou rôle hors `['ADMIN', 'SUPER_ADMIN']`.
`RouteMeta` typé via `declare module 'vue-router'` dans `index.ts`.

## ApiService

- `baseURL` depuis `VITE_API_BASE_URL`
- Intercepteur request : ajoute `Authorization: Bearer <token>`
- Intercepteur response : sur 401, `removeToken()` + redirect `/`
