<script lang="ts">
import type { PropType } from 'vue'
import type { ServiceAmenity } from '@/data/services'

export default {
	name: 'AmenitiesSection',
	props: {
		eyebrow: { type: String, required: true },
		title: { type: String, required: true },
		amenities: { type: Array as PropType<ServiceAmenity[]>, required: true },
	},
}
</script>

<template>
	<section class="min-h-[80vh] w-full bg-white px-6 py-24 md:py-32">
		<div class="mx-auto mt-6 flex max-w-6xl flex-col items-center gap-16">
			<div class="flex flex-col items-center gap-4 text-center">
				<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
					{{ eyebrow }}
				</span>
				<h2 class="font-serif text-4xl font-light text-neutral-900 md:text-5xl">
					{{ title }}
				</h2>
			</div>
			<div class="grid w-full grid-cols-1 gap-px bg-neutral-200 md:grid-cols-2 lg:grid-cols-4">
				<div
					v-for="amenity in amenities"
					:key="amenity.title"
					class="flex flex-col items-center gap-4 bg-white px-6 py-10 text-center"
				>
					<component :is="amenity.icon" class="text-brand-primary h-7 w-7" :stroke-width="1.2" />
					<h3 class="font-serif text-xl font-normal text-neutral-900">{{ amenity.title }}</h3>
					<p class="text-sm leading-relaxed text-neutral-500">{{ amenity.description }}</p>
				</div>
			</div>
		</div>
	</section>
</template>
