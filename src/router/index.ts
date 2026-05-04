import { createRouter, createWebHistory } from 'vue-router'
import { useAuthentificationStore } from '@/stores/authentificationStore'

declare module 'vue-router' {
	interface RouteMeta {
		requiresAuth?: boolean
		requiresAdmin?: boolean
		requiresClient?: boolean
		title?: string
	}
}

const ADMIN_ROLES = ['ADMIN', 'SUPER_ADMIN']

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	scrollBehavior() {
		return new Promise((resolve) => {
			requestAnimationFrame(() => resolve({ top: 0 }))
		})
	},
	routes: [
		{
			path: '/',
			component: () => import('@/layouts/LandingLayout.vue'),
			children: [
				{
					path: '',
					name: 'home',
					component: () => import('@/views/showcase/LandingView.vue'),
					meta: { title: "L'Artichaut — Hôtel de charme" },
				},
			],
		},
		{
			path: '/',
			component: () => import('@/layouts/DefaultLayout.vue'),
			children: [
				{
					path: 'chambres',
					name: 'rooms',
					component: () => import('@/views/showcase/RoomsView.vue'),
					meta: { title: "Nos chambres — L'Artichaut" },
				},
				{
					path: 'services',
					name: 'services',
					component: () => import('@/views/showcase/ServicesView.vue'),
					meta: { title: "Nos services — L'Artichaut" },
				},
				{
					path: 'actualites',
					name: 'actualites',
					component: () => import('@/views/Build.vue'),
					meta: { title: "Actualités — L'Artichaut" },
				},
				{
					path: 'connexion',
					name: 'connexion',
					component: () => import('@/views/profile/ConnexionView.vue'),
					meta: { title: "Connexion — L'Artichaut" },
				},
				{
					path: 'profil',
					name: 'profil',
					component: () => import('@/views/profile/ProfileView.vue'),
					meta: { requiresAuth: true, title: "Mon profil — L'Artichaut" },
				},
				{
					path: 'profil/role-erreur',
					name: 'erreurProfile',
					component: () => import('@/views/profile/ProfileNotAllowed.vue'),
					meta: { title: "Accès refusé — L'Artichaut" },
				},
				{
					path: 'inscription',
					name: 'createAcount',
					component: () => import('@/views/profile/CreateAcountView.vue'),
					meta: { title: "Créer un compte — L'Artichaut" },
				},
				{
					path: 'construction',
					name: 'build',
					component: () => import('@/views/Build.vue'),
					meta: { title: "en construction — L'Artichaut" },
				},
			],
		},
		{
			path: '/booking',
			component: () => import('@/layouts/BookingLayout.vue'),
			meta: { requiresAuth: true },
			children: [
				{
					path: 'selection-date',
					name: 'selection-date',
					component: () => import('@/views/booking/BookingSelectView.vue'),
					meta: { requiresAuth: true, title: "Choix des dates — L'Artichaut" },
				},
				{
					path: 'selection-chambre',
					name: 'selection-chambre',
					component: () => import('@/views/booking/BookingRoomsView.vue'),
					meta: { requiresAuth: true, title: "Choix de la chambre — L'Artichaut" },
				},
				{
					path: 'selection-option-chambre',
					name: 'selection-option-chambre',
					component: () => import('@/views/booking/BookingOptionView.vue'),
					meta: { requiresAuth: true, title: "Options — L'Artichaut" },
				},
				{
					path: 'resume',
					name: 'resume',
					component: () => import('@/views/booking/BookingInformationView.vue'),
					meta: { requiresAuth: true, title: "Récapitulatif — L'Artichaut" },
				},
				{
					path: 'paiement',
					name: 'paiement',
					component: () => import('@/views/booking/BookingPaiementView.vue'),
					meta: { requiresAuth: true, title: "Paiement — L'Artichaut" },
				},
				{
					path: 'validation',
					name: 'validation',
					component: () => import('@/views/booking/BookingSummaryView.vue'),
					meta: { requiresAuth: true, title: "Réservation confirmée — L'Artichaut" },
				},
			],
		},
		{
			path: '/admin',
			component: () => import('@/layouts/AdminLayout.vue'),
			meta: { requiresAuth: true, requiresAdmin: true },
			children: [
				{
					path: 'resume',
					name: 'dashboard',
					component: () => import('@/views/dashboard/DashboardView.vue'),
				},
				{
					path: 'user',
					name: 'adminUser',
					component: () => import('@/views/dashboard/UserAdminView.vue'),
				},
				{
					path: 'rooms',
					name: 'adminRooms',
					component: () => import('@/views/dashboard/RoomsAdminView.vue'),
				},
				{
					path: 'rooms/option',
					name: 'adminRoomsOption',
					component: () => import('@/views/dashboard/OptionRoomsAdminView.vue'),
				},
				{
					path: 'services',
					name: 'adminService',
					component: () => import('@/views/dashboard/ServiceOptionAdminView.vue'),
				},
				{
					path: 'reservation',
					name: 'adminreservation',
					component: () => import('@/views/dashboard/BookingListAdminView.vue'),
				},
				{
					path: 'reservation/:BookingId?',
					name: 'adminreservationUpdate',
					component: () => import('@/views/dashboard/BookingUpdateAdminView.vue'),
				},
				{
					path: 'landing',
					name: 'adminLanding',
					component: () => import('@/views/dashboard/LandingAdminView.vue'),
				},
				{
					path: 'news',
					name: 'adminNews',
					component: () => import('@/views/dashboard/NewsAdminView.vue'),
				},
			],
		},
		{
			path: '/actualités',
			redirect: '/actualites',
		},
		{
			path: '/:pathMatch(.*)*',
			name: 'notFound',
			component: () => import('@/views/NotFoundView.vue'),
			meta: { title: "Page introuvable — L'Artichaut" },
		},
	],
})

router.beforeEach((to) => {
	if (to.meta.requiresAuth || to.meta.requiresAdmin || to.meta.requiresClient) {
		const store = useAuthentificationStore()
		if (!store.isAuthenticate) {
			return { name: 'connexion', query: { redirect: to.fullPath } }
		}
		if (to.meta.requiresAdmin && !ADMIN_ROLES.includes(store.user.role)) {
			return { name: 'erreurProfile' }
		}
	}
})

router.afterEach((to) => {
	document.title = (to.meta.title as string) ?? "L'Artichaut — Hôtel"
})

export default router
