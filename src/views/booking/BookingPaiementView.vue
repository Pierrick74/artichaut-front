<script lang="ts">
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'
import BookingSummaryCard from '@/components/booking/BookingSummaryCard.vue'
import PersonalInfoForm from '@/components/booking/PersonalInfoForm.vue'
import { Button } from '@/components/ui/button'
import { useCheckoutStore } from '@/stores/bookingStore'
import { useCartStore } from '@/stores/cartStore'
import { PaymentService } from '@/service/PaymentService'
import { BookingService } from '@/service/BookingService'
import { loadStripe } from '@stripe/stripe-js'
import type { StripeEmbeddedCheckout } from '@stripe/stripe-js'

export default {
	components: { BookingSummaryCard, PersonalInfoForm, Button },
	data() {
		return {
			isLoading: false,
			showCheckout: false,
			checkout: null as StripeEmbeddedCheckout | null,
			errorMessage: '' as string,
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
				const bookingResponse = await BookingService.createBooking({
					genderClient: this.bookingStore.personalInfo.titre,
					prenom: this.bookingStore.personalInfo.prenom,
					nom: this.bookingStore.personalInfo.nom,
					indicatif: this.bookingStore.personalInfo.indicatif,
					telephone: this.bookingStore.personalInfo.telephone,
					email: this.bookingStore.personalInfo.email,
					pays: this.bookingStore.personalInfo.pays,
					adressePro: this.bookingStore.personalInfo.adressePro,
					adresse: this.bookingStore.personalInfo.adresse,
					adresseComplementaire: this.bookingStore.personalInfo.adresseComplementaire,
					codePostal: this.bookingStore.personalInfo.codePostal,
					ville: this.bookingStore.personalInfo.ville,
					societe: this.bookingStore.personalInfo.societe,
					beginDate: this.cartStore.beginDate,
					endDate: this.cartStore.endDate,
					nombrePersonnes: this.cartStore.nombrePersonnes,
					roomType: this.cartStore.selectedRoomType?.roomType.typeName ?? '',
					options: this.cartStore.selectedOptions.map((opt) => ({
						optionName: opt.nameOption,
						optionQuantity: opt.quantity,
					})),
					promocode: this.cartStore.promocode?.name ?? '',
				})
				this.bookingStore.setBookingId(bookingResponse.data.id)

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
			} catch (error: any) {
				const backendError = error?.response?.data?.error as string | undefined
				if (backendError === 'réservation déjà présente pour ce client') {
					this.errorMessage =
						'Une réservation existe déjà pour ce client. Veuillez contacter notre équipe si vous souhaitez modifier votre réservation.'
				} else {
					this.errorMessage =
						backendError ?? 'Une erreur est survenue lors du paiement. Veuillez réessayer.'
				}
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

			<template v-if="errorMessage">
				<div
					class="w-full max-w-md rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700"
				>
					{{ errorMessage }}
				</div>
				<Button
					class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white lg:w-auto lg:px-10"
					@click="$router.push({ name: 'selection-date' })"
					>Recommencer une réservation</Button
				>
			</template>

			<Button
				v-else
				class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto lg:px-10"
				:disabled="isLoading"
				@click="handlePay"
				>{{ isLoading ? 'CHARGEMENT...' : 'PAYER' }}</Button
			>
		</template>

		<div v-show="showCheckout" id="checkout" class="w-full max-w-xl" />
	</div>
</template>
