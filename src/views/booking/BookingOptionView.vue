<script lang="ts">
import OptionCard from '@/components/booking/OptionCard.vue'
import { type OptionType } from '@/stores/roomsTypeStore'
import { useCartStore } from '@/stores/cartStore'
import router from '@/router'
import Button from '@/components/ui/button/Button.vue'

export default {
	name: 'BookingOptionView',
	components: { OptionCard, Button },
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
	<div class="flex justify-center py-5">
		<div class="flex w-full flex-col gap-6">
			<h1 class="text-brand-primary text-4xl">Sélectionner vos options</h1>
			<div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
				<OptionCard
					v-for="option in cartStore.selectedRoomType?.roomType.options"
					:key="option.id"
					:optionType="option"
					@select="selectOption"
					@unselect="unselectOption"
				/>
			</div>
			<div class="flex w-full justify-center">
				<Button
					class="hover:bg-brand-primary bg-brand-hover text-brand-primary mx-auto w-full max-w-sm rounded-md py-3 font-semibold uppercase hover:text-white"
					@click="continuer"
				>
					Continuer
				</Button>
			</div>
		</div>
	</div>
</template>
