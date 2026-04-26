<script lang="ts">
import { Input as UiInput } from '@/components/ui/input'
import { Textarea as UiTextarea } from '@/components/ui/textarea'
import { Label as UiLabel } from '@/components/ui/label'
import { useLandingContentStore } from '@/stores/landingContentStore'

export default {
	components: { UiInput, UiTextarea, UiLabel },
	setup() {
		return { landingStore: useLandingContentStore() }
	},
	computed: {
		manifesto() {
			return this.landingStore.editorial.manifesto
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-4">
		<div class="flex flex-col gap-2">
			<UiLabel>Sur-titre</UiLabel>
			<UiInput v-model="manifesto.kicker" />
		</div>
		<div class="flex flex-col gap-2">
			<UiLabel>Texte</UiLabel>
			<UiTextarea v-model="manifesto.text" rows="4" />
		</div>
	</div>
</template>
