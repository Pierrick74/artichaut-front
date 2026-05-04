<script lang="ts">
import { Menu, User } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import logoArtichaut from '@/assets/photo/logo_artichaut.webp'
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

interface NavLink {
	name: string
	to: string | null
	icon?: boolean
	action?: string
}

const BASE_LINKS: NavLink[] = [
	{ name: 'Accueil', to: '/' },
	{ name: 'Hôtel', to: '/services' },
	{ name: 'Nos Chambres', to: '/chambres' },
	{ name: 'Newsletter', to: '/actualités' },
]

export default {
	components: {
		Menu,
		User,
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
		return { authStore, logoArtichaut, navigationMenuTriggerStyle }
	},
	computed: {
		isAdmin(): boolean {
			const role = this.authStore.user.role
			return role === 'ADMIN' || role === 'SUPER_ADMIN'
		},
		isAuthenticated(): boolean {
			return this.authStore.isAuthenticate
		},
		links(): NavLink[] {
			const adminLinks: NavLink[] = this.isAdmin ? [{ name: 'Dashboard', to: '/admin/resume' }] : []
			const authLinks: NavLink[] = this.authStore.isAuthenticate
				? [
						{ name: 'Profil', to: '/profil' },
						{ name: 'Se Déconnecter', to: null, action: 'deconnect' },
					]
				: [{ name: 'Se Connecter', to: '/connexion' }]
			return [...BASE_LINKS, ...authLinks, ...adminLinks]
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
		deconnect() {
			this.authStore.removeToken()
			this.$router.push('/')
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
					<button class="text-brand-primary" aria-label="Menu de navigation">
						<Menu class="h-6 w-6" />
					</button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start" class="w-56">
					<template v-for="link in links" :key="link.name">
						<DropdownMenuItem v-if="link.action">
							<button
								class="text-brand-primary w-full text-left text-sm tracking-wider uppercase"
								@click="deconnect"
							>
								{{ link.name }}
							</button>
						</DropdownMenuItem>
						<DropdownMenuItem v-else as-child>
							<router-link
								:to="link.to!"
								class="text-brand-primary w-full text-sm tracking-wider uppercase"
							>
								{{ link.name }}
							</router-link>
						</DropdownMenuItem>
					</template>
					<DropdownMenuSeparator />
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
						width="40"
						height="40"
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
							<button
								v-if="link.action"
								:class="navigationMenuTriggerStyle()"
								class="text-brand-primary cursor-pointer text-sm tracking-wider uppercase"
								@click="deconnect"
							>
								{{ link.name }}
							</button>
							<router-link
								v-else
								:to="link.to!"
								:class="[
									navigationMenuTriggerStyle(),
									'text-brand-primary text-sm tracking-wider uppercase',
									link.icon ? 'flex items-center gap-1.5' : '',
								]"
							>
								<User v-if="link.icon" class="h-4 w-4" />
								{{ link.name }}
							</router-link>
						</NavigationMenuLink>
					</NavigationMenuItem>
				</NavigationMenuList>
			</NavigationMenu>
		</nav>
	</header>
</template>
