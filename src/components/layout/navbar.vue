<script lang="ts">
import { Menu } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import logoArtichaut from '@/assets/photo/logo_artichaut.png'
import {
	DropdownMenu,
	DropdownMenuTrigger,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import {
	NavigationMenu,
	NavigationMenuList,
	NavigationMenuItem,
	NavigationMenuLink,
	navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { useAuthentificationStore } from '@/stores/authentificationStore'

export default {
	components: {
		Menu,
		Button,
		DropdownMenu,
		DropdownMenuTrigger,
		DropdownMenuContent,
		DropdownMenuItem,
		DropdownMenuSeparator,
		NavigationMenu,
		NavigationMenuList,
		NavigationMenuItem,
		NavigationMenuLink,
	},
	setup() {
		const authStore = useAuthentificationStore()
		return { authStore }
	},
	data() {
		return {
			navigationMenuTriggerStyle,
			baseLinks: [
				{ name: 'Accueil', to: '/' },
				{ name: 'Hôtel', to: '/services' },
				{ name: 'Nos Chambres', to: '/chambres' },
				{ name: 'Newsletter', to: '/actualités' },
			],
			logoArtichaut,
		}
	},
	computed: {
		isAdmin() {
			return ['ADMIN', 'SUPER_ADMIN'].includes(this.authStore.user.role)
		},
		links() {
			return [
				...this.baseLinks,
				this.authStore.isAuthenticate
					? { name: 'Mon Profil', to: '/profil' }
					: { name: 'Se Connecter', to: '/connexion' },
			]
		},
	},
	methods: {
		goToBooking() {
			if (this.authStore.isAuthenticate) {
				this.$router.push('/booking/selection-date')
			} else {
				this.$router.push({ path: '/connexion', query: { redirect: '/booking/selection-date' } })
			}
		},
	},
}
</script>

<template>
	<header class="border-brand-primary/20 w-full border-b bg-white">
		<div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
			<div class="hidden w-40 lg:block" />

			<!-- burger -->
			<DropdownMenu>
				<DropdownMenuTrigger as-child class="lg:hidden">
					<button class="text-brand-primary">
						<Menu class="h-6 w-6" />
					</button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start" class="w-56">
					<DropdownMenuItem v-for="link in links" :key="link.name" as-child>
						<router-link
							:to="link.to"
							class="text-brand-primary w-full text-sm tracking-wider uppercase"
						>
							{{ link.name }}
						</router-link>
					</DropdownMenuItem>
					<DropdownMenuSeparator />
					<DropdownMenuItem v-if="isAdmin" as-child>
						<router-link
							to="/dashboard"
							class="text-brand-primary w-full text-sm font-semibold tracking-wider uppercase"
						>
							Dashboard
						</router-link>
					</DropdownMenuItem>
					<DropdownMenuSeparator v-if="isAdmin" />
					<DropdownMenuItem>
						<Button
							class="bg-brand-primary hover:bg-brand-hover w-full text-white"
							@click="goToBooking"
						>
							Réserver
						</Button>
					</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>

			<router-link
				to="/"
				class="text-brand-primary text-2xl font-semibold tracking-widest uppercase"
			>
				<div class="flex items-center gap-3">
					<img
						:src="logoArtichaut"
						alt="Logo Hotel Artichaut"
						class="hidden h-10 w-10 rounded-full object-cover md:block"
					/>
					<p class="ml-5 md:m-0">Hotel Artichaut</p>
				</div>
			</router-link>

			<div class="hidden w-40 justify-end lg:flex">
				<Button class="bg-brand-primary hover:bg-brand-hover text-white" @click="goToBooking">
					Réserver
				</Button>
			</div>

			<div class="w-6 lg:hidden" />
		</div>

		<!-- Nav -->
		<nav class="border-brand-primary/10 hidden border-t lg:block">
			<NavigationMenu class="mx-auto max-w-7xl justify-center">
				<NavigationMenuList class="gap-1">
					<NavigationMenuItem v-for="link in links" :key="link.name">
						<NavigationMenuLink as-child>
							<router-link
								:to="link.to"
								:class="navigationMenuTriggerStyle()"
								class="text-brand-primary text-sm tracking-wider uppercase"
							>
								{{ link.name }}
							</router-link>
						</NavigationMenuLink>
					</NavigationMenuItem>
					<NavigationMenuItem v-if="isAdmin">
						<NavigationMenuLink as-child>
							<router-link
								to="/admin/resume"
								:class="navigationMenuTriggerStyle()"
								class="text-brand-primary text-sm font-semibold tracking-wider uppercase"
							>
								Dashboard
							</router-link>
						</NavigationMenuLink>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>
		</nav>
	</header>
</template>
