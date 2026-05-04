<script lang="ts">
import OptionCard from '@/components/booking/OptionCard.vue'
import BookingSummaryCard from '@/components/booking/BookingSummaryCard.vue'
import { type OptionType } from '@/stores/roomsTypeStore'
import { useCartStore } from '@/stores/cartStore'
import router from '@/router'
import Button from '@/components/ui/button/Button.vue'

export default {
	name: 'BookingOptionView',
	components: { OptionCard, Button, BookingSummaryCard },
	data() {
		return {
			cartStore: useCartStore(),
		}
	},
	async created() {
		if (!this.cartStore.hasSelectedRoomType) {
			router.push({ name: '/booking/selection-date' })
			return
		}
	},
	methods: {
		selectOption(option: OptionType) {
			this.cartStore.setOption(option)
		},
		unselectOption(option: OptionType) {
			this.cartStore.removeOption(option)
		},
		continuer() {
			router.push({ name: 'resume' })
		},
	},
}
</script>

<template>
	<div class="flex w-full justify-center py-5 lg:max-w-5xl">
		<div class="flex w-full flex-col gap-6">
			<h1 class="text-brand-primary text-4xl">Sélectionner vos options</h1>
			<div class="flex flex-col gap-8 md:flex-row">
				<div class="grid flex-1 grid-cols-1 gap-6 md:grid-cols-1 lg:grid-cols-2">
					<OptionCard
						v-for="option in cartStore.selectedRoomType?.roomType.options"
						:key="option.id"
						:optionType="option"
						@select="selectOption"
						@unselect="unselectOption"
					/>
				</div>
				<span class="md:sticky md:top-5 md:mx-0 md:max-w-none md:min-w-xs md:self-start">
					<BookingSummaryCard
						:is-validate="true"
						:is-light="true"
						class="border-brand-secondary border"
					/>
				</span>
			</div>
			<div class="flex w-full justify-center">
				<Button
					class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white lg:w-auto lg:px-10"
					@click="continuer"
				>
					Continuer
				</Button>
			</div>
		</div>
	</div>
</template>
