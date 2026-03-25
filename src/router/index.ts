import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DashboardView from '@/views/DashboardView.vue'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import CreateAcountView from '@/views/CreateAcountView.vue'
import ProfileView from '@/views/ProfileView.vue'

declare module 'vue-router' {
	interface RouteMeta {
		requiresAuth?: boolean
		requiresAdmin?: boolean
		requiresClient?: boolean
	}
}

const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN']
const CLIENT_ROLES = ['CLIENT']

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
			path: '/profile',
			name: 'profile',
			component: ProfileView,
			meta: { requiresAuth: true, requiresClient: true },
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
	if (to.meta.requiresAuth || to.meta.requiresAdmin || to.meta.requiresClient) {
		const store = useAuthentificationStore()
		if (!store.isAuthenticate) {
			return { name: 'home' }
		}
		if (to.meta.requiresAdmin && !ADMIN_ROLES.includes(store.role)) {
			return { name: 'home' }
		}
		if (to.meta.requiresClient && !CLIENT_ROLES.includes(store.role)) {
			return { name: 'home' }
		}
	}
})

export default router
