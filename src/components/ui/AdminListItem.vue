<script lang="ts">
import AdminButton from '@/components/ui/AdminButton.vue'

export default {
	components: { AdminButton },
	props: {
		imageUrl: {
			type: String,
			default: '',
		},
		imageAlt: {
			type: String,
			default: '',
		},
	},
	emits: ['edit', 'delete'],
}
</script>

<template>
	<div class="flex items-start gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm">
		<img
			v-if="imageUrl"
			:src="$imageUrl(imageUrl)"
			:alt="imageAlt"
			class="h-24 w-32 shrink-0 rounded-md object-cover"
		/>
		<div
			v-else
			class="flex h-24 w-32 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-xs text-neutral-400"
		>
			Pas de photo
		</div>

		<div class="flex flex-1 flex-col gap-1">
			<slot />
		</div>

		<div class="flex shrink-0 flex-col gap-2">
			<AdminButton @click="$emit('edit')">Modifier</AdminButton>
			<AdminButton @click="$emit('delete')">Supprimer</AdminButton>
		</div>
	</div>
</template>
