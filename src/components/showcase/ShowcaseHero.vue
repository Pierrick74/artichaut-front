<script lang="ts">
export default {
	name: 'ShowcaseHero',
	props: {
		image: { type: String, required: true },
		imageAlt: { type: String, default: '' },
		eyebrow: { type: String, required: true },
		title: { type: String, required: true },
		subtitle: { type: String, required: true },
	},
}
</script>

<template>
	<section class="relative flex h-[60vh] min-h-96 w-full items-end overflow-hidden">
		<img :src="image" :alt="imageAlt" fetchpriority="high" decoding="async" class="absolute inset-0 h-full w-full object-cover" />
		<div
			class="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_75%,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.55)_50%,rgba(0,0,0,0.2)_100%)]"
		></div>
		<div
			class="relative z-10 flex w-full flex-col items-center gap-4 px-6 pb-20 text-center text-white"
		>
			<span
				class="text-[0.75rem] tracking-[0.35em] uppercase [text-shadow:0_2px_8px_rgba(0,0,0,0.95)]"
			>
				{{ eyebrow }}
			</span>
			<h1
				class="font-serif text-5xl leading-tight font-light [text-shadow:0_4px_24px_rgba(0,0,0,0.9)] md:text-7xl"
			>
				{{ title }}
			</h1>
			<p
				class="max-w-xl font-serif text-lg italic [text-shadow:0_2px_12px_rgba(0,0,0,0.95)] md:text-xl"
			>
				{{ subtitle }}
			</p>
		</div>
	</section>
</template>
