import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DashboardView from '@/views/DashboardView.vue'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import CreateAcountView from '@/views/CreateAcountView.vue'

declare module 'vue-router' {
	interface RouteMeta {
		requiresAuth?: boolean
		requiresAdmin?: boolean
	}
}

const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN', 'CLIENT']

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: HomeView,
		},
		{
			path: '/dashboard',
			name: 'dashboard',
			component: DashboardView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/acount',
			name: 'createAcount',
			component: CreateAcountView,
		},
		{
			path: '/about',
			name: 'about',
			// route level code-splitting
			// this generates a separate chunk (About.[hash].js) for this route
			// which is lazy-loaded when the route is visited.
			component: () => import('../views/AboutView.vue'),
		},
	],
})

router.beforeEach((to) => {
	if (to.meta.requiresAuth || to.meta.requiresAdmin) {
		const store = useAuthentificationStore()
		if (!store.isAuthenticate) {
			return { name: 'home' }
		}
		if (to.meta.requiresAdmin && !ADMIN_ROLES.includes(store.role)) {
			return { name: 'home' }
		}
	}
})

export default router
