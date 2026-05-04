import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/profile/ConnexionView.vue'
import DashboardView from '@/views/dashboard/DashboardView.vue'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import CreateAcountView from '@/views/profile/CreateAcountView.vue'
import ProfileView from '@/views/profile/ProfileView.vue'
import LandingView from '@/views/showcase/LandingView.vue'
import LandingLayout from '@/layouts/LandingLayout.vue'
import RoomsView from '@/views/showcase/RoomsView.vue'
import ServicesView from '@/views/showcase/ServicesView.vue'
import NewsletterView from '@/views/showcase/NewsletterView.vue'
import ConnexionView from '../views/profile/ConnexionView.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import BookingLayout from '@/layouts/BookingLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'
import BookingSelectView from '@/views/booking/BookingSelectView.vue'
import BookingRoomsView from '@/views/booking/BookingRoomsView.vue'
import BookingOptionView from '@/views/booking/BookingOptionView.vue'
import BookingInformationView from '@/views/booking/BookingInformationView.vue'
import BookingPaiementView from '@/views/booking/BookingPaiementView.vue'
import BookingSummaryView from '@/views/booking/BookingSummaryView.vue'
import UserAdminView from '@/views/dashboard/UserAdminView.vue'
import RoomsAdminView from '@/views/dashboard/RoomsAdminView.vue'
import OptionRoomsAdminView from '@/views/dashboard/OptionRoomsAdminView.vue'
import ServiceOptionAdminView from '@/views/dashboard/ServiceOptionAdminView.vue'
import BookingListAdminView from '@/views/dashboard/BookingListAdminView.vue'
import BookingUpdateAdminView from '@/views/dashboard/BookingUpdateAdminView.vue'
import ProfileNotAllowed from '@/views/profile/ProfileNotAllowed.vue'
import LandingAdminView from '@/views/dashboard/LandingAdminView.vue'
import NewsAdminView from '@/views/dashboard/NewsAdminView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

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
		return { top: 0 }
	},
	routes: [
		{
			path: '/',
			component: LandingLayout,
			children: [
				{
					path: '',
					name: 'home',
					component: LandingView,
					meta: { title: "L'Artichaut — Hôtel de charme" },
				},
			],
		},
		{
			path: '/',
			component: DefaultLayout,
			children: [
				{
					path: 'chambres',
					name: 'rooms',
					component: RoomsView,
					meta: { title: "Nos chambres — L'Artichaut" },
				},
				{
					path: 'services',
					name: 'services',
					component: ServicesView,
					meta: { title: "Nos services — L'Artichaut" },
				},
				{
					path: 'actualites',
					name: 'actualites',
					component: NewsletterView,
					meta: { title: "Actualités — L'Artichaut" },
				},
				{
					path: 'connexion',
					name: 'connexion',
					component: ConnexionView,
					meta: { title: "Connexion — L'Artichaut" },
				},
				{
					path: 'profil',
					name: 'profil',
					component: ProfileView,
					meta: { requiresAuth: true, title: "Mon profil — L'Artichaut" },
				},
				{
					path: 'profil/role-erreur',
					name: 'erreurProfile',
					component: ProfileNotAllowed,
					meta: { title: "Accès refusé — L'Artichaut" },
				},
				{
					path: 'inscription',
					name: 'createAcount',
					component: CreateAcountView,
					meta: { title: "Créer un compte — L'Artichaut" },
				},
			],
		},
		{
			path: '/booking',
			component: BookingLayout,
			meta: { requiresAuth: true },
			children: [
				{
					path: 'selection-date',
					name: 'selection-date',
					component: BookingSelectView,
					meta: { requiresAuth: true, title: "Choix des dates — L'Artichaut" },
				},
				{
					path: 'selection-chambre',
					name: 'selection-chambre',
					component: BookingRoomsView,
					meta: { requiresAuth: true, title: "Choix de la chambre — L'Artichaut" },
				},
				{
					path: 'selection-option-chambre',
					name: 'selection-option-chambre',
					component: BookingOptionView,
					meta: { requiresAuth: true, title: "Options — L'Artichaut" },
				},
				{
					path: 'resume',
					name: 'resume',
					component: BookingInformationView,
					meta: { requiresAuth: true, title: "Récapitulatif — L'Artichaut" },
				},
				{
					path: 'paiement',
					name: 'paiement',
					component: BookingPaiementView,
					meta: { requiresAuth: true, title: "Paiement — L'Artichaut" },
				},
				{
					path: 'validation',
					name: 'validation',
					component: BookingSummaryView,
					meta: { requiresAuth: true, title: "Réservation confirmée — L'Artichaut" },
				},
			],
		},
		{
			path: '/admin',
			component: AdminLayout,
			meta: { requiresAuth: true, requiresAdmin: true },
			children: [
				{
					path: 'resume',
					name: 'dashboard',
					component: DashboardView,
				},
				{
					path: 'user',
					name: 'adminUser',
					component: UserAdminView,
				},
				{
					path: 'rooms',
					name: 'adminRooms',
					component: RoomsAdminView,
				},
				{
					path: 'rooms/option',
					name: 'adminRoomsOption',
					component: OptionRoomsAdminView,
				},
				{
					path: 'services',
					name: 'adminService',
					component: ServiceOptionAdminView,
				},
				{
					path: 'reservation',
					name: 'adminreservation',
					component: BookingListAdminView,
				},
				{
					path: 'reservation/:BookingId?',
					name: 'adminreservationUpdate',
					component: BookingUpdateAdminView,
				},
				{
					path: 'landing',
					name: 'adminLanding',
					component: LandingAdminView,
				},
				{
					path: 'news',
					name: 'adminNews',
					component: NewsAdminView,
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
			component: NotFoundView,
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
