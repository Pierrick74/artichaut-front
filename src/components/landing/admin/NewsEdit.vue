<script lang="ts">
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { useLandingContentStore } from '@/stores/landingContentStore'

export default {
	components: { UiInput, UiLabel },
	setup() {
		return { landingStore: useLandingContentStore() }
	},
	computed: {
		news() {
			return this.landingStore.editorial.news
		},
		items() {
			return this.landingStore.newsItems
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-4">
		<p class="text-sm text-neutral-600">
			Les actualités sont gérées dans la section dédiée du dashboard. Ici, seuls le sur-titre et
			le titre de la rubrique sont éditables.
		</p>
		<div class="grid gap-4 md:grid-cols-2">
			<div class="flex flex-col gap-2">
				<UiLabel>Sur-titre</UiLabel>
				<UiInput v-model="news.kicker" />
			</div>
			<div class="flex flex-col gap-2">
				<UiLabel>Titre</UiLabel>
				<UiInput v-model="news.title" />
			</div>
		</div>
		<div class="flex flex-col gap-2 text-sm text-neutral-700">
			<span class="font-semibold">Aperçu ({{ items.length }} actualités publiées)</span>
			<ul class="flex flex-col gap-1">
				<li v-for="(n, i) in items" :key="i" class="truncate">• {{ n.title }}</li>
				<li v-if="!items.length" class="text-neutral-500 italic">
					Aucune actualité publiée.
				</li>
			</ul>
		</div>
	</div>
</template>
