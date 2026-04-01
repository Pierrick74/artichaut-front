<script lang="ts">
import { Phone, AtSign } from 'lucide-vue-next'
import twitter from '@/assets/sociaux/Twitter.webp'
import linkedin from '@/assets/sociaux/linkedin.webp'
import youtube from '@/assets/sociaux/youtube.webp'
import facebook from '@/assets/sociaux/facebook.webp'

export default {
	components: { Phone, AtSign },
	data() {
		return { twitter, linkedin, youtube, facebook }
	},
}
</script>

<template>
	<div class="border-brand-primary/20 flex w-full justify-center border-t bg-white pb-10">
		<div class="grid grid-cols-2 items-start justify-start gap-2 py-5">
			<div class="flex flex-col justify-start gap-6">
				<p class="text-brand-primary text-xl uppercase">Contactez-nous</p>
				<span class="flex gap-2">
					<Phone />
					<p class="text-brand-primary">+33 (0)4 50 57 12 14</p>
				</span>
				<span class="flex gap-2">
					<AtSign />
					<p class="text-brand-primary">hotel@artichaut.com</p>
				</span>
				<span>
					<p class="text-brand-primary">Esplanade Augustin</p>
					<p class="text-brand-primary">1 Rue Eugène Aussedat</p>
					<p class="text-brand-primary">74960 Annecy, France</p>
				</span>
			</div>
			<div class="flex flex-col justify-start gap-6">
				<p class="text-brand-primary text-xl uppercase">POUR EN SAVOIR PLUS</p>
				<span class="flex flex-col gap-2">
					<p class="text-brand-primary">Accès & contact</p>
					<p class="text-brand-primary">Mobilité réduite</p>
					<p class="text-brand-primary">Presse</p>
					<p class="text-brand-primary">Recrutement</p>
					<p class="text-brand-primary">Gallerie Photos</p>
				</span>
			</div>
			<div class="col-span-2 flex w-full flex-col gap-4">
				<p class="text-brand-primary text-xl uppercase">SUIVEZ-nous</p>
				<div class="flex w-full justify-around gap-4">
					<img :src="twitter" alt="twitter" class="aspect-auto h-8 object-cover" />
					<img :src="linkedin" alt="linkedin" class="aspect-auto h-8 object-cover" />
					<img :src="youtube" alt="youtube" class="aspect-auto h-8 object-cover" />
					<img :src="facebook" alt="facebook" class="aspect-auto h-8 object-cover" />
				</div>
			</div>
		</div>
	</div>
</template>
