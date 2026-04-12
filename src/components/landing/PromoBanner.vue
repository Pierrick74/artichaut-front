<script lang="ts">
export default {
	props: {
		message: { type: String, default: 'Offre spéciale : -20% sur votre prochaine nuit' },
	},
}
</script>

<template>
	<div class="bg-brand-primary w-full px-4 py-2 text-center text-sm text-white">
		{{ message }}
	</div>
</template>
