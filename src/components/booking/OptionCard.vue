<script lang="ts">
import { Users, Expand, BedSingle, ChevronDown } from 'lucide-vue-next'
import type { PropType } from 'vue'
import type { OptionType } from '@/stores/roomsTypeStore'
import Button from '@/components/ui/button/Button.vue'
import {
	NumberField,
	NumberFieldContent,
	NumberFieldDecrement,
	NumberFieldIncrement,
	NumberFieldInput,
} from '@/components/ui/number-field'
import { bookingInfoStore } from '@/stores/bookingInfoStore'

const optionImages = import.meta.glob('@/assets/option/*', {
	eager: true,
	import: 'default',
}) as Record<string, string>

//TODO mettre une description
export default {
	components: {
		Users,
		Expand,
		BedSingle,
		ChevronDown,
		Button,
		NumberField,
		NumberFieldContent,
		NumberFieldDecrement,
		NumberFieldIncrement,
		NumberFieldInput,
	},
	props: {
		optionType: {
			type: Object as PropType<OptionType>,
			required: true,
		},
	},
	setup() {
		const infoStore = bookingInfoStore()
		return { infoStore }
	},
	data() {
		return {
			isDetailsOpen: false,
			isLg: false,
			mediaQuery: null as MediaQueryList | null,
			isSelected: false,
			quantity: 0,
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
		isPerPerson(): boolean {
			return this.optionType.priceMode === 'PER_PERSON_PER_NIGHT'
		},
		priceDescription(): string {
			switch (this.optionType.priceMode) {
				case 'PER_PERSON_PER_NIGHT':
					return 'par personne / nuit'
				case 'PER_WEEK':
					return 'par semaine'
				case 'PER_NIGHT':
					return 'par nuit'
				default:
					return ''
			}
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
			if (this.isSelected) {
				if (this.quantity === 0) this.quantity = 1
				this.$emit('select', { ...this.optionType, quantity: this.quantity })
			} else {
				this.quantity = 0
				this.$emit('unselect', this.optionType)
			}
		},
		onQuantityChange(val: number) {
			this.quantity = val
			if (val > 0) {
				this.isSelected = true
				this.$emit('select', { ...this.optionType, quantity: val })
			} else {
				this.isSelected = false
				this.$emit('unselect', this.optionType)
			}
		},
	},
}
</script>
<template>
	<div class="border-brand-secondary bg-brand-fond flex w-full flex-col gap-3 rounded-lg border">
		<img
			v-if="optionImage"
			:src="optionImage"
			:alt="optionType.nameOption"
			class="h-48 w-full shrink-0 rounded-t-lg object-cover"
		/>
		<span class="mb-2 flex flex-1 flex-col justify-between px-2">
			<div>
				<div class="flex items-start justify-between">
					<h2 class="text-brand-primary text-3xl font-bold">{{ optionType.nameOption }}</h2>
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
					<p>{{ optionType.description }}</p>
				</div>
			</div>
			<div>
				<div class="my-4">
					<div class="flex flex-col">
						<span class="text-brand-primary text-lg font-bold">{{ optionType.priceOption }} €</span>
						<span v-if="priceDescription" class="text-md text-gray-500">
							{{ priceDescription }}</span
						>
					</div>
				</div>
				<template v-if="isPerPerson">
					<div>
						<div class="mx-auto max-w-40">
							<NumberField
								:min="0"
								:max="infoStore.nombrePersonnes"
								:model-value="quantity"
								@update:model-value="onQuantityChange"
							>
								<NumberFieldContent>
									<NumberFieldDecrement
										class="bg-brand-secondary hover:bg-brand-primary rounded-lg hover:text-white"
									/>
									<NumberFieldInput class="border-0 shadow-none focus-visible:ring-0" />
									<NumberFieldIncrement
										class="bg-brand-secondary hover:bg-brand-primary rounded-lg hover:text-white"
									/>
								</NumberFieldContent>
							</NumberField>
						</div>
					</div>
				</template>
				<Button
					v-else
					:class="[
						'w-full rounded-md py-3 font-semibold uppercase disabled:cursor-not-allowed disabled:opacity-50',
						isSelected
							? 'bg-brand-primary hover:bg-brand-hover hover:text-brand-primary text-white'
							: 'bg-brand-hover text-brand-primary hover:bg-brand-primary hover:text-white',
					]"
					@click="toggleSelect"
				>
					{{ isSelected ? 'retirer' : 'sélectionner' }}
				</Button>
			</div>
		</span>
	</div>
</template>
