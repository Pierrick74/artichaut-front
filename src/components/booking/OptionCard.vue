<script lang="ts">
import { Users, Expand, BedSingle, ChevronDown } from 'lucide-vue-next'
import type { PropType } from 'vue'
import type { OptionType } from '@/stores/roomsTypeStore'
import Button from '@/components/ui/button/Button.vue'

const optionImages = import.meta.glob('@/assets/option/*', {
	eager: true,
	import: 'default',
}) as Record<string, string>

//TODO mettre une description
export default {
	components: { Users, Expand, BedSingle, ChevronDown },
	props: {
		optionType: {
			type: Object as PropType<OptionType>,
			required: true,
		},
	},
	data() {
		return {
			isDetailsOpen: false,
			isLg: false,
			mediaQuery: null as MediaQueryList | null,
			description: 'test de description a implementer',
			isSelected: false,
		}
	},
	mounted() {
		this.mediaQuery = window.matchMedia('(min-width: 1024px)')
		this.isLg = this.mediaQuery.matches
		this.mediaQuery.addEventListener('change', this.onMediaChange)
	},
	beforeUnmount() {
		this.mediaQuery?.removeEventListener('change', this.onMediaChange)
	},
	computed: {
		optionImage(): string {
			const match = Object.entries(optionImages).find(([path]) =>
				path.toLowerCase().includes(this.optionType.nameOption.toLowerCase()),
			)
			const fallback = Object.entries(optionImages).find(([path]) =>
				path.toLowerCase().includes('default'),
			)
			return match ? match[1] : fallback ? fallback[1] : ''
		},
	},
	methods: {
		onMediaChange(e: MediaQueryListEvent) {
			this.isLg = e.matches
		},
		toggleDetails() {
			this.isDetailsOpen = !this.isDetailsOpen
		},
		toggleSelect() {
			this.isSelected = !this.isSelected
			this.$emit(this.isSelected ? 'select' : 'unselect', this.optionType)
		},
	},
}
</script>
<template>
	<div
		class="border-brand-secondary bg-brand-fond flex w-full flex-col gap-3 rounded-lg border md:w-md lg:mx-3 lg:w-full lg:flex-row"
	>
		<img
			v-if="optionImage"
			:src="optionImage"
			:alt="optionType.nameOption"
			class="h-48 w-full shrink-0 rounded-t-lg object-cover lg:h-auto lg:w-1/2 lg:rounded-t-none lg:rounded-l-lg lg:rounded-tl-lg"
		/>
		<span class="mb-2 flex flex-1 flex-col justify-between px-2 lg:px-4 lg:py-4">
			<div>
				<div class="flex items-start justify-between">
					<h2 class="text-brand-primary text-lg font-bold">{{ optionType.nameOption }}</h2>
					<span
						class="bg-brand-primary ml-2 shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold text-white transition-opacity duration-200"
						:class="{ 'opacity-0': !isSelected }"
					>
						Sélectionné
					</span>
				</div>
				<button
					v-if="!isLg"
					class="text-brand-primary ml-auto flex cursor-pointer items-center gap-1 text-sm font-medium hover:underline"
					@click="toggleDetails"
				>
					Plus de détails
					<ChevronDown
						class="h-4 w-4 transition-transform duration-200"
						:class="{ 'rotate-180': isDetailsOpen }"
					/>
				</button>
				<div v-if="isDetailsOpen || isLg" class="pt-3 text-sm text-gray-600">
					<p>{{ description }}</p>
				</div>
			</div>
			<div>
				<div class="my-4">
					<div>
						A partir de
						<span class="text-brand-primary text-lg font-bold">{{ optionType.priceOption }} €</span>
					</div>
				</div>
				<Button
					class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
					@click="toggleSelect"
				>
					{{ isSelected ? 'retirer' : 'sélectionner' }}
				</Button>
			</div>
		</span>
	</div>
</template>
