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
		hero() {
			return this.landingStore.editorial.hero
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-4">
		<div class="flex flex-col gap-2">
			<UiLabel>Titre</UiLabel>
			<UiInput v-model="hero.title" />
		</div>
		<div class="flex flex-col gap-2">
			<UiLabel>Sous-titre</UiLabel>
			<UiInput v-model="hero.subtitle" />
		</div>
		<div class="grid gap-4 md:grid-cols-2">
			<div class="flex flex-col gap-2">
				<UiLabel>Bouton principal</UiLabel>
				<UiInput v-model="hero.primaryCta" />
			</div>
			<div class="flex flex-col gap-2">
				<UiLabel>Bouton secondaire</UiLabel>
				<UiInput v-model="hero.secondaryCta" />
			</div>
		</div>
	</div>
</template>
