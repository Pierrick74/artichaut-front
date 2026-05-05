<script lang="ts">
export default {
	props: {
		label: { type: String, required: true },
		htmlFor: { type: String, default: '' },
		required: { type: Boolean, default: false },
	},
}
</script>

<template>
	<div class="flex flex-col gap-1">
		<label :for="htmlFor || undefined" class="text-brand-primary text-sm font-medium">
			{{ label }}<span v-if="required" class="text-red-600">*</span>
		</label>
		<slot />
	</div>
</template>
