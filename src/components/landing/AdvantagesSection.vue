<script lang="ts">
import { BedDouble, Car, Briefcase, Wifi, Utensils, Sparkles } from 'lucide-vue-next'

interface Advantage {
	icon: string
	title: string
	description: string
}

const iconMap: Record<string, unknown> = {
	bed: BedDouble,
	parking: Car,
	bag: Briefcase,
	wifi: Wifi,
	food: Utensils,
	spa: Sparkles,
}

export default {
	props: {
		kicker: { type: String, default: 'Nos attentions' },
		title: { type: String, default: 'Une hospitalité sur mesure' },
		advantages: {
			type: Array as () => Advantage[],
			default: () => [
				{
					icon: 'bed',
					title: 'Chambres raffinées',
					description: '32 chambres pensées pour votre confort',
				},
				{
					icon: 'food',
					title: 'Table gourmande',
					description: 'Petit-déjeuner, demi & pension complète',
				},
				{ icon: 'parking', title: 'Parking privé', description: 'Un accès discret et sécurisé' },
				{ icon: 'spa', title: 'Services dédiés', description: 'Pressing, conciergerie, bagagerie' },
			],
		},
	},
	computed: {
		resolvedIcons() {
			return this.advantages.map((a) => iconMap[a.icon] ?? Sparkles)
		},
	},
}
</script>

<template>
	<section class="w-full px-6 py-24 md:py-32">
		<div class="mx-auto flex h-screen max-w-6xl flex-col items-center gap-16">
			<div class="flex flex-col items-center gap-4 text-center">
				<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">{{ kicker }}</span>
				<h2 class="font-serif text-4xl font-light text-neutral-900 md:text-5xl">{{ title }}</h2>
			</div>

			<div class="grid w-full grid-cols-1 md:grid-cols-4 md:divide-x md:divide-neutral-200">
				<div
					v-for="(a, i) in advantages"
					:key="i"
					class="flex flex-col items-center gap-4 px-6 py-8 text-center"
				>
					<component
						:is="resolvedIcons[i]"
						class="text-brand-primary h-7 w-7"
						:stroke-width="1.2"
					/>
					<h3 class="font-serif text-xl font-normal text-neutral-900">{{ a.title }}</h3>
					<p class="text-sm leading-relaxed text-neutral-500">{{ a.description }}</p>
				</div>
			</div>
		</div>
	</section>
</template>
