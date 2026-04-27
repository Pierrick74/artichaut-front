<script lang="ts">
export default {
	name: 'ShowcaseIntro',
	props: {
		eyebrow: { type: String, required: true },
		text: { type: String, required: true },
	},
}
</script>

<template>
	<section class="flex w-full items-center justify-center px-6 py-24 md:py-32">
		<div class="flex max-w-3xl flex-col items-center gap-8 text-center">
			<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
				{{ eyebrow }}
			</span>
			<p class="font-serif text-2xl leading-normal font-light text-neutral-800 italic md:text-3xl">
				{{ text }}
			</p>
			<div class="bg-brand-primary/40 h-px w-16"></div>
		</div>
	</section>
</template>
