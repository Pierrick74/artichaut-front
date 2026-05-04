<script lang="ts">
import posterFallback from '@/assets/poster.webp'

export default {
	props: {
		title: { type: String, required: true },
		subtitle: { type: String, required: true },
		primaryCta: { type: String, required: true },
		secondaryCta: { type: String, required: true },
		videoSrc: { type: String, default: '' },
		poster: { type: String, default: '' },
	},
	data() {
		return {
			posterFallback,
			checkIn: '',
			checkOut: '',
			guests: 2,
		}
	},
}
</script>

<template>
	<section class="relative flex h-screen min-h-160 w-full items-end overflow-hidden">
		<video
			autoplay
			muted
			loop
			playsinline
			preload="metadata"
			fetchpriority="high"
			:poster="poster || posterFallback"
			class="absolute inset-0 h-full w-full object-cover"
		>
			<source :src="videoSrc" type="video/mp4" />
		</video>

		<div v-if="!poster && !videoSrc" class="absolute inset-0 animate-pulse bg-neutral-400"></div>

		<div
			class="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_75%,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.8)_40%,rgba(0,0,0,0.35)_75%,transparent_100%)]"
		></div>

		<div
			class="relative z-10 flex w-full flex-col items-center gap-10 px-6 pb-28 text-center text-white"
		>
			<div class="flex flex-col items-center gap-6">
				<span
					class="text-[0.75rem] font-medium tracking-[0.35em] uppercase [text-shadow:0_2px_8px_rgba(0,0,0,0.95),0_0_2px_rgba(0,0,0,1)]"
					>Hôtel ★★★</span
				>
				<h1
					class="font-serif text-6xl leading-[1.05] font-light [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_2px_6px_rgba(0,0,0,1)] md:text-8xl"
				>
					{{ title }}
				</h1>
				<p
					class="font-serif text-xl italic [text-shadow:0_2px_12px_rgba(0,0,0,0.95),0_1px_3px_rgba(0,0,0,1)] md:text-2xl"
				>
					{{ subtitle }}
				</p>
			</div>

			<div class="flex items-center gap-10">
				<router-link
					:to="{ name: 'selection-date' }"
					class="text-sm font-medium tracking-[0.25em] uppercase transition [text-shadow:0_2px_8px_rgba(0,0,0,0.95),0_0_2px_rgba(0,0,0,1)] hover:underline hover:underline-offset-6 hover:opacity-70"
				>
					{{ primaryCta }}
				</router-link>
				<a
					href="#manifesto"
					class="text-sm font-medium tracking-[0.25em] uppercase transition [text-shadow:0_2px_8px_rgba(0,0,0,0.95),0_0_2px_rgba(0,0,0,1)] hover:underline-offset-6 hover:opacity-70"
				>
					{{ secondaryCta }}
				</a>
			</div>
		</div>
	</section>
</template>
