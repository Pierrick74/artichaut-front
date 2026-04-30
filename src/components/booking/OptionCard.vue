<script lang="ts">
import type { PropType } from 'vue'
import type { OptionType, RoomOption } from '@/stores/roomsTypeStore'
import Button from '@/components/ui/button/Button.vue'
import {
	NumberField,
	NumberFieldContent,
	NumberFieldDecrement,
	NumberFieldIncrement,
	NumberFieldInput,
} from '@/components/ui/number-field'
import { useCartStore } from '@/stores/cartStore'

export default {
	components: {
		Button,
		NumberField,
		NumberFieldContent,
		NumberFieldDecrement,
		NumberFieldIncrement,
		NumberFieldInput,
	},
	props: {
		optionType: {
			type: Object as PropType<RoomOption | OptionType>,
			required: true,
		},
	},
	setup() {
		const infoStore = useCartStore()
		return { infoStore }
	},
	data() {
		return {
			isSelected: false,
			quantity: 0,
		}
	},
	computed: {
		isPerPerson(): boolean {
			return this.optionType.priceMode === 'PER_PERSON_PER_NIGHT'
		},
		showNumberField(): boolean {
			return this.isPerPerson && this.infoStore.nombrePersonnes > 1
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
		setQuantity(val: number) {
			this.quantity = val
			this.isSelected = val > 0
			if (val > 0) {
				this.$emit('select', { ...this.optionType, quantity: val })
			} else {
				this.$emit('unselect', this.optionType)
			}
		},
		toggleSelect() {
			this.setQuantity(this.isSelected ? 0 : this.quantity || 1)
		},
		onQuantityChange(val: number) {
			this.setQuantity(val)
		},
	},
}
</script>
<template>
	<div class="border-brand-secondary bg-brand-fond flex w-full flex-col gap-3 rounded-lg border">
		<img
			v-if="optionType.imageUrl"
			:src="$imageUrl(optionType.imageUrl)"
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
				<div class="pt-3 text-sm text-gray-600">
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
				<div v-if="showNumberField" class="mx-auto max-w-40">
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
