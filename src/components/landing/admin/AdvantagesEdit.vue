<script lang="ts">
import { Button as UiButton } from '@/components/ui/button'
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { useLandingContentStore } from '@/stores/landingContentStore'
import type { LandingAdvantage } from '@/stores/landingContentStore'

const ICON_CHOICES = [
	{ value: 'bed', label: 'Lit' },
	{ value: 'food', label: 'Restauration' },
	{ value: 'parking', label: 'Parking' },
	{ value: 'wifi', label: 'Wifi' },
	{ value: 'bag', label: 'Conciergerie' },
	{ value: 'spa', label: 'Spa' },
]

export default {
	components: { UiButton, UiInput, UiLabel },
	setup() {
		return { landingStore: useLandingContentStore() }
	},
	data() {
		return {
			iconChoices: ICON_CHOICES,
		}
	},
	computed: {
		advantages() {
			return this.landingStore.editorial.advantages
		},
	},
	methods: {
		addAdvantage() {
			this.advantages.items.push({
				icon: 'bed',
				title: '',
				description: '',
			} satisfies LandingAdvantage)
		},
		removeAdvantage(index: number) {
			this.advantages.items.splice(index, 1)
		},
	},
}
</script>

<template>
	<div class="flex flex-col gap-4">
		<div class="grid gap-4 md:grid-cols-2">
			<div class="flex flex-col gap-2">
				<UiLabel>Sur-titre</UiLabel>
				<UiInput v-model="advantages.kicker" />
			</div>
			<div class="flex flex-col gap-2">
				<UiLabel>Titre</UiLabel>
				<UiInput v-model="advantages.title" />
			</div>
		</div>
		<div class="flex items-center justify-between">
			<span class="text-sm font-semibold text-neutral-600">Points forts</span>
			<UiButton
				class="bg-brand-secondary hover:bg-brand-primary rounded-md px-4 py-1 text-sm text-white"
				@click="addAdvantage"
			>
				+ Ajouter
			</UiButton>
		</div>
		<div class="flex flex-col gap-4">
			<div
				v-for="(item, i) in advantages.items"
				:key="i"
				class="flex flex-col gap-3 rounded-md border border-neutral-200 bg-white p-4"
			>
				<div class="flex items-center justify-between">
					<span class="text-sm font-semibold text-neutral-600">Point fort #{{ i + 1 }}</span>
					<button
						class="text-sm text-red-600 hover:underline"
						type="button"
						@click="removeAdvantage(i)"
					>
						Supprimer
					</button>
				</div>
				<div class="grid gap-3 md:grid-cols-3">
					<div class="flex flex-col gap-2">
						<UiLabel>Icône</UiLabel>
						<select
							v-model="item.icon"
							class="h-9 rounded-md border border-neutral-300 px-2 text-sm"
						>
							<option v-for="opt in iconChoices" :key="opt.value" :value="opt.value">
								{{ opt.label }}
							</option>
						</select>
					</div>
					<div class="flex flex-col gap-2 md:col-span-2">
						<UiLabel>Titre</UiLabel>
						<UiInput v-model="item.title" />
					</div>
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Description</UiLabel>
					<UiInput v-model="item.description" />
				</div>
			</div>
		</div>
	</div>
</template>
