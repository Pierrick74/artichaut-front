<script lang="ts">
import { Button } from '@/components/ui/button'

export default {
	name: 'ShowcaseCta',
	components: { Button },
	props: {
		eyebrow: { type: String, required: true },
		title: { type: String, required: true },
		buttonLabel: { type: String, required: true },
	},
	emits: ['action'],
}
</script>

<template>
	<section class="bg-brand-fond w-full px-6 py-24 md:py-32">
		<div class="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
			<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
				{{ eyebrow }}
			</span>
			<h2 class="font-serif text-3xl font-light text-neutral-900 md:text-4xl">
				{{ title }}
			</h2>
			<Button
				class="bg-brand-primary hover:bg-brand-hover rounded-md px-8 py-3 text-sm font-medium tracking-[0.2em] text-white uppercase"
				@click="$emit('action')"
			>
				{{ buttonLabel }}
			</Button>
		</div>
	</section>
</template>
