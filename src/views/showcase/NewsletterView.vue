<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'
import { useHead } from '@unhead/vue'

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '')

export default {
	components: { Button },
	setup() {
		useHead({
			title: "Actualités — L'Artichaut Hôtel",
			meta: [
				{ name: 'description', content: "Retrouvez les dernières actualités de L'Artichaut : événements, offres spéciales, nouveautés et conseils pour profiter au mieux de votre séjour." },
				{ property: 'og:title', content: "Actualités — L'Artichaut Hôtel" },
				{ property: 'og:description', content: "Événements, offres et nouveautés de L'Artichaut." },
				{ property: 'og:type', content: 'website' },
				{ property: 'og:url', content: SITE_URL + '/actualites' },
				{ property: 'og:image', content: SITE_URL + '/og-home.webp' },
				{ property: 'og:image:width', content: '1408' },
				{ property: 'og:image:height', content: '768' },
				{ property: 'og:locale', content: 'fr_FR' },
				{ name: 'twitter:card', content: 'summary_large_image' },
				{ name: 'twitter:title', content: "Actualités — L'Artichaut Hôtel" },
				{ name: 'twitter:image', content: SITE_URL + '/og-home.webp' },
			],
			link: [{ rel: 'canonical', href: SITE_URL + '/actualites' }],
		})
	},
	methods: {
		handleLogout() {
			const store = useAuthentificationStore()
			store.removeToken()
			router.push('/')
		},
	},
	computed: {
		name() {
			return useAuthentificationStore().user.name
		},
		surname() {
			return useAuthentificationStore().user.surname
		},
	},
}
</script>

<template>
	<div class="flex flex-col items-center justify-center min-h-screen gap-6">
		<h1 class="text-3xl font-bold text-brand-primary">Bonjour Client {{ name }} {{ surname }} !</h1>
		<Button
			class="bg-brand-primary hover:bg-brand-hover text-white font-semibold py-3 px-6 rounded-md"
			@click="handleLogout"
		>
			Se déconnecter
		</Button>
	</div>
</template>
