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
		triggerFileInput() {
			;(this.$refs.fileInput as HTMLInputElement).click()
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-3">
		<div v-if="imageUrl" class="relative">
			<img :src="$imageUrl(imageUrl)" alt="Aperçu" class="h-40 w-full rounded-md object-cover" />
		</div>
		<div
			v-else
			class="flex h-40 w-full items-center justify-center rounded-md border-2 border-dashed border-neutral-300 bg-neutral-50 text-sm text-neutral-400"
		>
			Aucune image
		</div>
		<input ref="fileInput" type="file" accept="image/*" @change="handleChange" class="hidden" />
		<button
			type="button"
			@click="triggerFileInput"
			class="flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				class="h-4 w-4"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
				/>
			</svg>
			{{ imageUrl ? "Changer l'image" : 'Choisir une image' }}
		</button>
		<span v-if="uploading" class="text-xs text-neutral-500">Upload en cours…</span>
	</div>
</template>
