<script lang="ts">
import { Button } from '@/components/ui/button'
import logoArtichaut from '@/assets/photo/logo_artichaut.webp'
import artichautImg from '@/assets/photo/artichaut.webp'
import router from '@/router'

export default {
	components: { Button },
	data() {
		return {
			logoArtichaut,
			artichautImg,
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
				<img :src="logoArtichaut" alt="L'Artichaut" class="h-16 object-contain" />
				<p class="text-8xl font-bold text-brand-primary">404</p>
				<h1 class="text-2xl font-bold text-brand-primary text-center">Page introuvable</h1>
				<p class="text-brand-secondary text-center">
					La page que vous recherchez n'existe pas ou a été déplacée.
				</p>
				<Button
					class="w-full bg-brand-primary hover:bg-brand-hover text-white font-semibold py-3 rounded-md"
					@click="goHome"
				>
					Retour à l'accueil
				</Button>
			</div>
		</div>
		<div class="w-full md:w-1/2 h-screen hidden md:flex">
			<img
				:src="artichautImg"
				alt="L'Artichaut"
				class="w-full h-full object-cover"
			/>
		</div>
	</main>
</template>
