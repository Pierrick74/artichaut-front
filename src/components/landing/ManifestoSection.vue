<script lang="ts">
export default {
	props: {
		kicker: { type: String, default: 'L’art de recevoir' },
		text: {
			type: String,
			default:
				'Depuis plus de trente ans, L’Artichaut cultive une idée simple : offrir à chacun de nos hôtes un moment suspendu, où le raffinement se fait discret et l’attention, sincère.',
		},
	},
}
</script>

<template>
	<section
		id="manifesto"
		class="flex h-screen w-full items-center justify-center px-6 py-32 md:py-48"
	>
		<div class="flex max-w-3xl flex-col items-center gap-8 text-center">
			<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">{{ kicker }}</span>
			<p class="font-serif text-3xl leading-[1.4] font-light text-neutral-800 italic md:text-4xl">
				{{ text }}
			</p>
			<div class="bg-brand-primary/40 h-px w-16"></div>
		</div>
	</section>
</template>
