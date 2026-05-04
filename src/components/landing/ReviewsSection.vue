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
		kicker: { type: String, required: true },
		reviews: {
			type: Array as () => Review[],
			required: true,
		},
	},
	data() {
		return { current: 0 }
	},
	computed: {
		active(): Review | null {
			return this.reviews[this.current] ?? null
		},
	},
	methods: {
		prev() {
			if (!this.reviews.length) return
			this.current = (this.current - 1 + this.reviews.length) % this.reviews.length
		},
		next() {
			if (!this.reviews.length) return
			this.current = (this.current + 1) % this.reviews.length
		},
	},
}
</script>

<template>
	<section
		v-if="active"
		class="bg-brand-neutral/40 flex h-[70vh] w-full items-center justify-center px-6"
	>
		<div class="mx-auto flex max-w-4xl flex-col items-center gap-12 text-center">
			<span class="text-[0.7rem] tracking-[0.35em] text-neutral-700 uppercase">{{ kicker }}</span>

			<blockquote class="flex flex-col items-center gap-8">
				<div class="text-brand-primary/60 font-serif text-6xl leading-none">“</div>
				<p
					class="font-serif text-2xl leading-normal font-light text-neutral-800 italic md:text-4xl"
				>
					{{ active.description }}
				</p>
				<div class="flex flex-col items-center gap-2">
					<div class="text-brand-accent tracking-widest">
						{{ '★'.repeat(active.rating)
						}}<span class="text-neutral-300">{{ '★'.repeat(5 - active.rating) }}</span>
					</div>
					<cite class="text-[0.7rem] tracking-[0.3em] text-neutral-500 uppercase not-italic">
						— {{ active.name }}
					</cite>
				</div>
			</blockquote>

			<div v-if="reviews.length > 1" class="flex items-center gap-8">
				<button
					aria-label="Précédent"
					class="text-neutral-400 transition hover:text-neutral-800"
					@click="prev"
				>
					<ChevronLeft :size="22" :stroke-width="1.2" />
				</button>
				<div class="flex gap-2">
					<span
						v-for="(_, i) in reviews"
						:key="i"
						class="bg-brand-primary h-px w-8 transition-opacity duration-300"
						:class="i === current ? 'opacity-100' : 'opacity-25'"
					></span>
				</div>
				<button
					aria-label="Suivant"
					class="text-neutral-400 transition hover:text-neutral-800"
					@click="next"
				>
					<ChevronRight :size="22" :stroke-width="1.2" />
				</button>
			</div>
		</div>
	</section>
</template>
