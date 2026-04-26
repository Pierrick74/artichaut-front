<script lang="ts">
export default {
	props: {
		title: { type: String, required: true },
	},
}
</script>

<template>
	<section class="border-brand-secondary bg-brand-fond flex flex-col gap-4 rounded-lg border p-6">
		<div class="flex items-center justify-between">
			<h2 class="text-brand-primary text-xl font-semibold">{{ title }}</h2>
			<slot name="header-actions" />
		</div>
		<slot />
	</section>
</template>
