<script lang="ts">
export default {
	props: {
		message: { type: String, required: true },
	},
}
</script>

<template>
	<div class="bg-brand-primary w-full px-4 py-2 text-center text-sm text-white">
		{{ message }}
	</div>
</template>
