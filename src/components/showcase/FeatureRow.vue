<script lang="ts">
import type { Component, PropType } from 'vue'

export default {
	name: 'FeatureRow',
	props: {
		icon: { type: Object as PropType<Component>, required: true },
		title: { type: String, required: true },
		subtitle: { type: String, required: true },
		description: { type: String, required: true },
		hours: { type: String, default: '' },
		image: { type: String, default: '' },
		imageAlt: { type: String, default: '' },
		reverse: { type: Boolean, default: false },
	},
}
</script>

<template>
	<div
		class="flex flex-col items-center gap-10 md:gap-20"
		:class="reverse ? 'md:flex-row-reverse' : 'md:flex-row'"
	>
		<div
			class="flex flex-1 flex-col justify-center gap-5 md:max-w-md"
			:class="reverse ? 'items-start' : 'md:items-end'"
		>
			<component :is="icon" class="text-brand-primary h-9 w-9" :stroke-width="1.2" />
			<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
				{{ subtitle }}
			</span>
			<h2 class="font-serif text-3xl font-light text-neutral-900 md:text-4xl">
				{{ title }}
			</h2>
			<p class="text-base leading-relaxed text-neutral-600" :class="reverse ? '' : 'md:text-right'">
				{{ description }}
			</p>
			<p v-if="hours" class="text-sm tracking-wide text-neutral-500 italic">
				{{ hours }}
			</p>
		</div>
		<div
			class="flex flex-1 items-center justify-center"
			:class="reverse ? 'md:justify-start' : 'md:justify-end'"
		>
			<img
				v-if="image"
				:src="image"
				:alt="imageAlt || title"
				loading="lazy"
				decoding="async"
				class="aspect-4/5 w-full max-w-md object-cover md:max-w-md"
			/>
		</div>
	</div>
</template>
