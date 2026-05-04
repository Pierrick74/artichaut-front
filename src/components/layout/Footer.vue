<script lang="ts">
import { Phone, AtSign } from 'lucide-vue-next'
import twitter from '@/assets/sociaux/Twitter.webp'
import linkedin from '@/assets/sociaux/linkedin.webp'
import youtube from '@/assets/sociaux/youtube.webp'
import facebook from '@/assets/sociaux/facebook.webp'
import logo from '@/assets/photo/logo_artichaut.webp'

export default {
	components: { Phone, AtSign },
	data() {
		return { twitter, linkedin, youtube, facebook, logo }
	},
}
</script>

<template>
	<div class="border-brand-primary/20 flex w-full flex-col items-center border-t bg-white pb-10">
		<div class="grid w-full grid-cols-1 gap-6 px-10 py-5 md:grid-cols-3 lg:grid-cols-4">
			<span class="hidden md:col-span-1 md:block lg:col-span-1"></span>
			<span class="flex flex-col items-center justify-center">
				<img
					:src="logo"
					alt="logo"
					width="140"
					height="140"
					class="aspect-auto h-35 w-35 object-cover opacity-15"
					:style="{ transform: `rotate(-30deg)` }"
				/>
			</span>
			<div class="flex flex-col justify-start gap-0">
				<p class="text-brand-primary mb-2 text-xl uppercase">Hotel Artichaut</p>
				<span>
					<p class="text-brand-primary">Esplanade Augustin</p>
					<p class="text-brand-primary">1 Rue Eugène Aussedat</p>
					<p class="text-brand-primary">74960 Annecy, France</p>
				</span>
				<span class="flex gap-2">
					<Phone :size="18" />
					<a class="text-brand-primary" href="tel:+33450571214">+33 (0)4 50 57 12 14</a>
				</span>
				<span class="flex gap-2">
					<AtSign :size="18" />
					<a class="text-brand-primary" href="mailto:hotel@artichaut.com">hotel@artichaut.com</a>
				</span>
			</div>
			<div class="flex flex-col gap-4">
				<p class="text-brand-primary text-lg uppercase">Retrouvez-nous sur:</p>
				<div class="flex gap-4">
					<router-link :to="{ name: 'build' }">
						<img
							:src="twitter"
							alt="twitter"
							width="24"
							height="24"
							class="aspect-auto h-6 object-cover"
						/>
					</router-link>
					<router-link :to="{ name: 'build' }">
						<img
							:src="linkedin"
							alt="linkedin"
							width="24"
							height="24"
							class="aspect-auto h-6 object-cover"
						/>
					</router-link>
					<router-link :to="{ name: 'build' }">
						<img
							:src="youtube"
							alt="youtube"
							width="34"
							height="24"
							class="aspect-auto h-6 object-cover"
						/>
					</router-link>
					<router-link :to="{ name: 'build' }">
						<img
							:src="facebook"
							alt="facebook"
							width="24"
							height="24"
							class="aspect-auto h-6 object-cover"
						/>
					</router-link>
				</div>
			</div>
			<div class="flex flex-col gap-4 md:col-span-4 lg:col-span-4">
				<div class="flex flex-col justify-center gap-2 md:flex-row md:gap-8">
					<router-link :to="{ name: 'build' }" class="text-brand-primary"
						>Accès & contact</router-link
					>
					<router-link :to="{ name: 'build' }" class="text-brand-primary"
						>Mobilité réduite</router-link
					>
					<router-link :to="{ name: 'build' }" class="text-brand-primary">Presse</router-link>
					<router-link :to="{ name: 'build' }" class="text-brand-primary">Recrutement</router-link>
					<router-link :to="{ name: 'build' }" class="text-brand-primary"
						>Gallerie Photos</router-link
					>
				</div>
			</div>
		</div>
	</div>
</template>
