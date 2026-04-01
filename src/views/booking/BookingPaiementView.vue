<script lang="ts">
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'
import BookingSummaryCard from '@/components/booking/BookingSummaryCard.vue'
import PersonalInfoForm from '@/components/booking/PersonalInfoForm.vue'
import { Button } from '@/components/ui/button'
import { useCheckoutStore } from '@/stores/bookingStore'
import { useCartStore } from '@/stores/cartStore'
import { PaymentService } from '@/service/PaymentService'
import { loadStripe } from '@stripe/stripe-js'
import type { StripeEmbeddedCheckout } from '@stripe/stripe-js'

export default {
	components: { BookingSummaryCard, PersonalInfoForm, Button },
	data() {
		return {
			isLoading: false,
			showCheckout: false,
			checkout: null as StripeEmbeddedCheckout | null,
		}
	},
	setup() {
		const bookingStore = useCheckoutStore()
		const cartStore = useCartStore()
		return { bookingStore, cartStore }
	},
	methods: {
		handleLogout() {
			const store = useAuthentificationStore()
			store.removeToken()
			router.push('/')
		},
		async handlePay() {
			this.isLoading = true
			try {
				const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY)
				if (!stripe) {
					console.error('Stripe failed to load')
					return
				}

				const response = await PaymentService.createCheckoutSession({
					amount: this.cartStore.getTotal * 100,
					description: `Réservation ${this.cartStore.selectedRoomType?.roomType.typeName ?? ''} du ${this.cartStore.beginDate} au ${this.cartStore.endDate}`,
					returnUrl: `${window.location.origin}/booking/validation?session_id={CHECKOUT_SESSION_ID}`,
				})

				this.checkout = await stripe.createEmbeddedCheckoutPage({
					clientSecret: response.data.clientSecret,
				})

				this.showCheckout = true
				this.$nextTick(() => {
					this.checkout?.mount('#checkout')
				})
			} catch (error) {
				console.error('Erreur lors de la création de la session de paiement', error)
			} finally {
				this.isLoading = false
			}
		},
	},
	beforeUnmount() {
		this.checkout?.destroy()
	},
}
</script>

<template>
	<div class="pb-8w-max-2xl flex w-full flex-col items-center justify-center gap-6 px-4 pt-2">
		<template v-if="!showCheckout">
			<div class="w-full max-w-xl">
				<BookingSummaryCard />
			</div>

			<Button
				class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full max-w-md rounded-md py-3 font-semibold uppercase hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
				:disabled="isLoading"
				@click="handlePay"
				>{{ isLoading ? 'CHARGEMENT...' : 'PAYER' }}</Button
			>
		</template>

		<div v-show="showCheckout" id="checkout" class="w-full max-w-xl" />
	</div>
</template>
