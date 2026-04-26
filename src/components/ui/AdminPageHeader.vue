<script lang="ts">
export default {
	props: {
		title: {
			type: String,
			required: true,
		},
		success: {
			type: String,
			default: '',
		},
		error: {
			type: String,
			default: '',
		},
	},
}
</script>

<template>
	<header class="flex items-center justify-between">
		<h1 class="text-brand-primary text-3xl font-bold">{{ title }}</h1>
		<div class="flex items-center gap-4">
			<span v-if="success" class="text-sm text-green-600">{{ success }}</span>
			<span v-if="error" class="text-sm text-red-600">{{ error }}</span>
			<slot />
		</div>
	</header>
</template>
