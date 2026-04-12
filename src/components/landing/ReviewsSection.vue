<script lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

interface Review {
	title: string
	description: string
	rating: number
	name: string
	avatar: string
}

export default {
	components: { ChevronLeft, ChevronRight },
	props: {
		kicker: { type: String, default: 'Ils nous ont confié leur séjour' },
		reviews: {
			type: Array as () => Review[],
			default: () => [
				{
					title: 'Un séjour hors du temps',
					description:
						'Chaque détail respire l’élégance. L’accueil, la table, la quiétude des lieux… Nous sommes repartis avec le sentiment rare d’avoir été réellement attendus.',
					rating: 5,
					name: 'Daniel Pierre',
					avatar: '',
				},
				{
					title: 'Une adresse précieuse',
					description:
						'Le raffinement sans ostentation. Une cuisine juste, une chambre baignée de lumière, et cette douceur qu’on ne trouve que dans les belles maisons.',
					rating: 5,
					name: 'Marie Dupont',
					avatar: '',
				},
				{
					title: 'Nous reviendrons',
					description:
						'Tout est pensé, tout est vrai. Une parenthèse que l’on garde longtemps en mémoire.',
					rating: 4,
					name: 'Claire Laurent',
					avatar: '',
				},
			],
		},
	},
	data() {
		return { current: 0 }
	},
	computed: {
		active(): Review {
			return this.reviews[this.current] as Review
		},
	},
	methods: {
		prev() {
			this.current = (this.current - 1 + this.reviews.length) % this.reviews.length
		},
		next() {
			this.current = (this.current + 1) % this.reviews.length
		},
	},
}
</script>

<template>
	<section class="bg-brand-neutral/40 w-full px-6 py-32">
		<div class="mx-auto flex max-w-4xl flex-col items-center gap-12 text-center">
			<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">{{ kicker }}</span>

			<blockquote class="flex flex-col items-center gap-8">
				<div class="text-brand-primary/60 font-serif text-6xl leading-none">“</div>
				<p class="font-serif text-2xl leading-normal font-light text-neutral-800 italic md:text-4xl">
					{{ active.description }}
				</p>
				<div class="flex flex-col items-center gap-2">
					<div class="text-brand-accent tracking-widest">
						{{ '★'.repeat(active.rating) }}<span class="text-neutral-300">{{ '★'.repeat(5 - active.rating) }}</span>
					</div>
					<cite class="text-[0.7rem] tracking-[0.3em] text-neutral-500 uppercase not-italic">
						— {{ active.name }}
					</cite>
				</div>
			</blockquote>

			<div class="flex items-center gap-8">
				<button aria-label="Précédent" class="text-neutral-400 transition hover:text-neutral-800" @click="prev">
					<ChevronLeft :size="22" :stroke-width="1.2" />
				</button>
				<div class="flex gap-2">
					<span
						v-for="(_, i) in reviews"
						:key="i"
						class="h-px w-8 transition"
						:class="i === current ? 'bg-brand-primary' : 'bg-neutral-300'"
					></span>
				</div>
				<button aria-label="Suivant" class="text-neutral-400 transition hover:text-neutral-800" @click="next">
					<ChevronRight :size="22" :stroke-width="1.2" />
				</button>
			</div>
		</div>
	</section>
</template>
