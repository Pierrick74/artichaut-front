<script lang="ts">
import { Button } from '@/components/ui/button'
import logoArtichaut from '@/assets/photo/logo_artichaut.webp'
import artichautImg from '@/assets/photo/grow_artichaut.webp'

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
			this.$router.push('/')
		},
	},
}
</script>

<template>
	<main class="flex min-h-[70vh]">
		<div class="bg-brand-fond flex w-full items-center justify-center md:w-1/2">
			<div class="flex w-full max-w-md flex-col items-center gap-8 px-6">
				<img :src="logoArtichaut" alt="L'Artichaut" class="h-16 object-contain" />

				<div class="flex flex-col items-center gap-4">
					<h1 class="text-brand-primary text-center text-2xl font-bold">Page en construction</h1>

					<p class="text-brand-secondary text-center leading-relaxed">
						Comme un artichaut soigneusement cultivé, les plus belles choses méritent qu'on leur
						laisse le temps de s'épanouir.
					</p>

					<p class="text-brand-secondary text-center leading-relaxed">
						Notre site est en pleine floraison — nous mettons tout notre soin à vous préparer
						quelque chose à la hauteur de vos attentes.
					</p>
				</div>

				<div class="bg-brand-primary/30 h-px w-16"></div>

				<div class="flex flex-col items-center gap-2">
					<p class="text-brand-secondary text-center italic">Revenez nous voir bientôt.</p>
					<p class="text-brand-secondary text-center italic">
						Nous serons ravis de vous accueillir, feuille après feuille.
					</p>
				</div>

				<div class="bg-brand-primary/30 h-px w-16"></div>

				<div class="flex flex-col items-center gap-3">
					<p class="text-brand-secondary text-center text-sm">
						Pour toute demande ou réservation, notre équipe reste joignable&nbsp;:
					</p>
					<a
						href="mailto:contact@hotel-artichaut.fr"
						class="text-brand-primary font-semibold hover:underline"
					>
						hotel@artichaut.com
					</a>
					<p class="text-brand-primary font-semibold">+33 (0)4 50 57 12 14</p>
				</div>

				<Button
					class="bg-brand-primary hover:bg-brand-hover w-full rounded-md py-3 font-semibold text-white"
					@click="goHome"
				>
					Retour à l'accueil
				</Button>
			</div>
		</div>

		<div class="hidden h-[70vh] w-full md:flex md:w-1/2">
			<img :src="artichautImg" alt="L'Artichaut" class="h-full w-full object-cover" />
		</div>
	</main>
</template>
