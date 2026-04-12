<script lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

interface NewsItem {
	title: string
	image: string
	description: string
}

export default {
	components: { ArrowUpRight },
	props: {
		kicker: { type: String, default: 'Journal de la maison' },
		title: { type: String, default: 'Actualités & rendez-vous' },
		news: {
			type: Array as () => NewsItem[],
			default: () => [
				{
					title: 'Soirée Chandelles & Piano',
					image: '',
					description:
						'Une soirée musicale intimiste au cœur du salon, autour d’un menu signature.',
				},
				{
					title: 'Nouvelle carte d’automne',
					image: '',
					description: 'Les produits de saison sublimés par notre chef, du mardi au samedi.',
				},
				{
					title: 'Escapade spa & détente',
					image: '',
					description: 'Deux nuits, un massage, et la promesse d’un véritable ressourcement.',
				},
			],
		},
	},
}
</script>

<template>
	<section class="w-full px-6 py-32">
		<div class="mx-auto flex max-w-6xl flex-col gap-16">
			<div class="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
				<div class="flex flex-col gap-3">
					<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">{{
						kicker
					}}</span>
					<h2 class="font-serif text-4xl font-light text-neutral-900 md:text-5xl">{{ title }}</h2>
				</div>
				<a
					href="#"
					class="text-[0.7rem] tracking-[0.3em] text-neutral-600 uppercase transition hover:text-neutral-900"
				>
					Voir tout →
				</a>
			</div>

			<div class="grid gap-6 md:grid-cols-2 md:grid-rows-2">
				<article v-if="news[0]" class="group relative row-span-2 overflow-hidden bg-neutral-200">
					<div class="aspect-3/4 w-full overflow-hidden">
						<img
							v-if="news[0].image"
							:src="news[0].image"
							:alt="news[0].title"
							loading="lazy"
							decoding="async"
							class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
						/>
					</div>
					<div
						class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/30 to-transparent p-8 text-white"
					>
						<div class="translate-y-4 transition duration-500 group-hover:translate-y-0">
							<h3 class="font-serif text-3xl font-light">{{ news[0].title }}</h3>
							<p class="mt-2 max-w-md text-sm opacity-90">{{ news[0].description }}</p>
						</div>
					</div>
				</article>

				<article
					v-for="(n, i) in news.slice(1, 3)"
					:key="i"
					class="group relative overflow-hidden bg-neutral-200"
				>
					<div class="aspect-4/3 w-full overflow-hidden">
						<img
							v-if="n.image"
							:src="n.image"
							:alt="n.title"
							loading="lazy"
							decoding="async"
							class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
						/>
					</div>
					<div
						class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/20 to-transparent p-6 text-white"
					>
						<div class="flex items-end justify-between gap-4">
							<div class="translate-y-3 transition duration-500 group-hover:translate-y-0">
								<h3 class="font-serif text-2xl font-light">{{ n.title }}</h3>
								<p class="mt-1 text-sm opacity-90">{{ n.description }}</p>
							</div>
							<ArrowUpRight
								class="shrink-0 opacity-70 transition group-hover:opacity-100"
								:size="20"
								:stroke-width="1.3"
							/>
						</div>
					</div>
				</article>
			</div>
		</div>
	</section>
</template>
