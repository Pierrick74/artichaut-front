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

declare module 'vue-router' {
	interface RouteMeta {
		requiresAuth?: boolean
		requiresAdmin?: boolean
		requiresClient?: boolean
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
				},
				{
					path: 'services',
					name: 'services',
					component: ServicesView,
				},
				{
					path: 'actualités',
					name: 'actualités',
					component: NewsletterView,
				},
				{
					path: 'connexion',
					name: 'connexion',
					component: ConnexionView,
				},
				{
					path: 'profil',
					name: 'profil',
					component: ProfileView,
					meta: { requiresAuth: true },
				},
				{
					path: 'profil/role-erreur',
					name: 'erreurProfile',
					component: ProfileNotAllowed,
				},
				{
					path: 'inscription',
					name: 'createAcount',
					component: CreateAcountView,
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
				},
				{
					path: 'selection-chambre',
					name: 'selection-chambre',
					component: BookingRoomsView,
				},
				{
					path: 'selection-option-chambre',
					name: 'selection-option-chambre',
					component: BookingOptionView,
				},
				{
					path: 'resume',
					name: 'resume',
					component: BookingInformationView,
				},
				{
					path: 'paiement',
					name: 'paiement',
					component: BookingPaiementView,
				},
				{
					path: 'validation',
					name: 'validation',
					component: BookingSummaryView,
				},
			],
		},
		{
			path: '/admin/resume',
			name: 'dashboard',
			component: DashboardView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/admin/user',
			name: 'adminUser',
			component: UserAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/admin/rooms',
			name: 'adminRooms',
			component: RoomsAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/admin/rooms/option',
			name: 'adminRoomsOption',
			component: OptionRoomsAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/admin/services',
			name: 'adminService',
			component: ServiceOptionAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/admin/reservation',
			name: 'adminreservation',
			component: BookingListAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/admin/landing',
			name: 'adminLanding',
			component: LandingAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		{
			path: '/admin/news',
			name: 'adminNews',
			component: NewsAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
		},
		//TODO a modifier
		{
			path: '/admin/reservation/:BookingId?',
			name: 'adminreservation',
			component: BookingUpdateAdminView,
			meta: { requiresAuth: true, requiresAdmin: true },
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

export default router
