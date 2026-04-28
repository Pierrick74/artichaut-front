<script lang="ts">
export default {
	props: {
		label: {
			type: String,
			required: true,
		},
		value: {
			type: String,
			default: '—',
		},
	},
}
</script>

<template>
	<div class="flex items-center gap-4 rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
		<div class="flex flex-col gap-1">
			<span class="text-xs font-medium uppercase tracking-wide text-neutral-400">{{ label }}</span>
			<span class="text-brand-primary text-2xl font-bold">{{ value }}</span>
		</div>
	</div>
</template>
