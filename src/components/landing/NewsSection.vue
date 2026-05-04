<script lang="ts">
import NewsCard from './NewsCard.vue'

interface NewsItem {
	title: string
	imageUrl: string
	description: string
	eventDate: string
}

export default {
	components: { NewsCard },
	props: {
		kicker: { type: String, required: true },
		title: { type: String, required: true },
		news: {
			type: Array as () => NewsItem[],
			required: true,
		},
	},
}
</script>

<template>
	<section class="min-h-[70vh] w-full px-6 py-20">
		<div class="mx-auto flex max-w-6xl flex-col gap-16">
			<div class="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
				<div class="flex flex-col gap-3">
					<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">{{
						kicker
					}}</span>
					<h2 class="font-serif text-4xl font-light text-neutral-900 md:text-5xl">{{ title }}</h2>
				</div>
				<router-link
					to="/construction"
					class="text-[0.7rem] tracking-[0.3em] text-neutral-600 uppercase transition hover:text-neutral-900"
				>
					Voir tout →
				</router-link>
			</div>

			<div class="grid gap-6 md:grid-cols-2 md:grid-rows-2">
				<NewsCard
					v-if="news[0]"
					:title="news[0].title"
					:description="news[0].description"
					:image-url="news[0].imageUrl"
					:event-date="news[0].eventDate"
					big
				/>
				<NewsCard
					v-for="(n, i) in news.slice(1, 3)"
					:key="i"
					:title="n.title"
					:description="n.description"
					:image-url="n.imageUrl"
					:event-date="n.eventDate"
				/>
			</div>
		</div>
	</section>
</template>
