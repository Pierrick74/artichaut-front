<script lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

export default {
	components: { ArrowUpRight },
	props: {
		title: { type: String, required: true },
		description: { type: String, required: true },
		imageUrl: { type: String, default: '' },
		big: { type: Boolean, default: false },
		eventDate: { type: String, required: true },
	},
	computed: {
		formattedDate(): string {
			const d = new Date(this.eventDate)
			if (isNaN(d.getTime())) return ''
			return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
		},
	},
}
</script>

<template>
	<article class="group relative overflow-hidden bg-neutral-200" :class="{ 'row-span-2': big }">
		<div :class="big ? 'absolute inset-0' : 'aspect-4/3 w-full overflow-hidden'">
			<img
				v-if="imageUrl"
				:src="$imageUrl(imageUrl)"
				:alt="title"
				loading="lazy"
				decoding="async"
				class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
			/>
		</div>

		<div
			class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/90 to-transparent text-white"
			:class="big ? 'via-black/60 px-8 pt-24 pb-8' : 'via-black/90 px-6 pt-16 pb-6'"
		>
			<div v-if="big" class="translate-y-4 transition duration-500 group-hover:translate-y-0">
				<p
					v-if="formattedDate"
					class="mb-2 text-[0.65rem] font-bold tracking-widest text-white/80 uppercase"
				>
					{{ formattedDate }}
				</p>
				<h3 class="font-serif text-3xl font-light drop-shadow-md">{{ title }}</h3>
				<p class="mt-2 max-w-md text-sm text-white/85 drop-shadow">{{ description }}</p>
			</div>

			<div v-else class="flex items-end justify-between gap-4">
				<div class="translate-y-3 transition duration-500 group-hover:translate-y-0">
					<p class="mb-1 text-[0.65rem] font-bold tracking-widest text-white/80 uppercase">
						{{ formattedDate }}
					</p>
					<h3 class="font-serif text-2xl font-light drop-shadow-md">{{ title }}</h3>
					<p class="mt-1 text-sm text-white/85 drop-shadow">{{ description }}</p>
				</div>
				<ArrowUpRight
					class="shrink-0 opacity-70 transition group-hover:opacity-100"
					:size="20"
					:stroke-width="1.3"
				/>
			</div>
		</div>
	</article>
</template>
