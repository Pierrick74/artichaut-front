<script lang="ts">
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { useLandingContentStore } from '@/stores/landingContentStore'

export default {
	components: { UiInput, UiLabel },
	setup() {
		return { landingStore: useLandingContentStore() }
	},
	computed: {
		promoBanner() {
			return this.landingStore.editorial.promoBanner
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-4">
		<label class="flex items-center gap-2 text-sm">
			<input v-model="promoBanner.enabled" type="checkbox" />
			Afficher le bandeau
		</label>
		<div class="flex flex-col gap-2">
			<UiLabel>Message</UiLabel>
			<UiInput v-model="promoBanner.message" />
		</div>
	</div>
</template>
