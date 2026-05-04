<script lang="ts">
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'
import {
	House,
	CalendarDays,
	BedDouble,
	Wrench,
	Newspaper,
	Layout,
	Users,
	LogOut,
	UserPlus,
} from 'lucide-vue-next'
import logo from '@/assets/photo/logo_artichaut.webp'

export default {
	name: 'AdminLayout',
	components: {
		House,
		CalendarDays,
		BedDouble,
		Wrench,
		Newspaper,
		Layout,
		Users,
		LogOut,
		UserPlus,
	},
	setup() {
		const store = useAuthentificationStore()
		return { store }
	},
	data() {
		return {
			logo,
			navItems: [
				{ name: 'Dashboard', icon: 'House', route: 'dashboard' },
				{ name: 'Réservations', icon: 'CalendarDays', route: 'adminreservation' },
				{ name: 'Gestion chambres', icon: 'BedDouble', route: 'adminRooms' },
				{ name: 'Gestion services', icon: 'Wrench', route: 'adminService' },
				{ name: 'Actualités', icon: 'Newspaper', route: 'adminNews' },
				{ name: 'Landing', icon: 'Layout', route: 'adminLanding' },
				{ name: 'Gestion utilisateurs', icon: 'UserPlus', route: 'adminUser' },
			],
		}
	},
	methods: {
		handleLogout() {
			this.store.removeToken()
			router.push('/connexion')
		},
	},
	computed: {
		currentRoute() {
			return this.$route.name?.toString() ?? ''
		},
	},
}
</script>

<template>
	<div class="bg-brand-fond flex min-h-screen">
		<!-- Sidebar -->
		<aside class="bg-brand-secondary sticky top-0 flex h-screen w-64 flex-col">
			<!-- Logo -->
			<router-link
				:to="{ name: 'home' }"
				class="bg-brand-fond m-6 flex items-center gap-3 rounded-xl px-1 py-3"
			>
				<img
					src="@/assets/photo/logo_artichaut.webp"
					alt="L'artichaut"
					class="h-10 w-10 object-contain"
				/>

				<span class="text-brand-primary text-lg font-semibold">Hotel Artichaut</span>
			</router-link>

			<!-- Navigation -->
			<nav class="flex flex-1 flex-col gap-1 px-3 pt-4">
				<router-link
					v-for="item in navItems"
					:key="item.route"
					:to="{ name: item.route }"
					class="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-150"
					:class="
						currentRoute?.startsWith(item.route)
							? 'text-brand-primary bg-white/20 font-semibold'
							: 'text-brand-primary'
					"
				>
					<component :is="item.icon" class="h-5 w-5 shrink-0" />
					<span>{{ item.name }}</span>
				</router-link>
			</nav>

			<!-- Déconnexion -->
			<div class="p-3 pb-6">
				<button
					class="text-brand-primary/70 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-150 hover:bg-white/20"
					@click="handleLogout"
				>
					<LogOut class="h-5 w-5 shrink-0" />
					<span>Déconnexion</span>
				</button>
			</div>
		</aside>

		<!-- Main content -->
		<main class="bg-brand-fond flex flex-1 flex-col overflow-auto p-8">
			<router-view />
		</main>
	</div>
</template>
