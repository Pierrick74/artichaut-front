<script lang="ts">
export default {
	props: {
		imageUrl: {
			type: String,
			default: '',
		},
		uploading: {
			type: Boolean,
			default: false,
		},
	},
	emits: ['change'],
	methods: {
		handleChange(event: Event) {
			this.$emit('change', event)
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-2">
		<div v-if="imageUrl" class="mb-2">
			<img
				:src="$imageUrl(imageUrl)"
				alt="Aperçu"
				class="h-40 w-full rounded-md object-cover"
			/>
		</div>
		<input type="file" accept="image/*" @change="handleChange" class="text-sm" />
		<span v-if="uploading" class="text-xs text-neutral-500">Upload en cours…</span>
	</div>
</template>
