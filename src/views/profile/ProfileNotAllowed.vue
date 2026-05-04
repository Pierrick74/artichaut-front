<script lang="ts">
import { Button } from '@/components/ui/button'
import logoArtichaut from '@/assets/photo/logo_artichaut.webp'
import lockArtichaut from '@/assets/photo/lockArtichaud.webp'
import router from '@/router'

export default {
	components: { Button },
	data() {
		return {
			lockArtichaut,
			logoArtichaut,
		}
	},
	methods: {
		goHome() {
			router.push('/')
		},
	},
}
</script>

<template>
	<main class="min-h-screen flex">
		<div class="w-full md:w-1/2 flex items-center justify-center bg-brand-fond">
			<div class="flex flex-col w-full max-w-sm px-4 gap-6 items-center">
				<img :src="logoArtichaut" alt="Artichaut" class="h-16 object-contain" />
				<h1 class="text-3xl font-bold mb-2 text-brand-primary text-center">
					Vous n'avez pas les droits
				</h1>
				<p class="text-brand-secondary text-center">
					Vous n'avez pas les permissions nécessaires pour accéder à cette page.
				</p>
				<Button
					class="w-full bg-brand-primary hover:bg-brand-hover text-white font-semibold py-3 rounded-md"
					@click="goHome"
				>
					Retour à l'accueil
				</Button>
			</div>
		</div>
		<div class="w-full md:w-1/2 h-screen hidden md:flex bg-brand-fond justify-center items-center">
			<img
				:src="lockArtichaut"
				alt="Artichaut"
				class="max-w-150 min-w-50 aspect-square object-cover"
			/>
		</div>
	</main>
</template>
