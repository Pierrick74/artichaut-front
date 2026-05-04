<script lang="ts">
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'
import BookingSummaryCard from '@/components/booking/BookingSummaryCard.vue'
import PersonalInfoForm from '@/components/booking/PersonalInfoForm.vue'
import { Button } from '@/components/ui/button'
import { useCheckoutStore } from '@/stores/bookingStore'
import { useCartStore } from '@/stores/cartStore'

export default {
	components: { BookingSummaryCard, PersonalInfoForm, Button },
	setup() {
		const bookingStore = useCheckoutStore()
		const cartStore = useCartStore()
		return { bookingStore, cartStore }
	},
	computed: {
		isFormValid() {
			const f = this.bookingStore.personalInfo
			const required = [f.titre, f.prenom, f.nom, f.indicatif, f.telephone, f.email, f.adresse, f.codePostal, f.ville]
			if (f.adressePro) required.push(f.societe)
			return required.every((v) => v && v.trim() !== '')
		},
	},
	methods: {
		handleLogout() {
			const store = useAuthentificationStore()
			store.removeToken()
			router.push('/')
		},
		handlePay() {
			if (!this.isFormValid) return
			//TODO a faire l'appel api quand back ok
			console.log('personalInfo', this.bookingStore.personalInfo)
			console.log('cart', this.cartStore.$state)
			router.push({ name: 'paiement' })
			return
		},
	},
}
</script>

<template>
	<div class="flex min-h-screen max-w-xl flex-col items-center justify-center gap-6 px-4 pt-2 pb-8">
		<div class="w-full">
			<BookingSummaryCard />
		</div>
		<div class="w-full">
			<PersonalInfoForm />
		</div>
		<div class="w-full space-y-4 rounded-xl bg-white p-6">
			<h2 class="text-2xl font-bold">Conditions générales de vente</h2>

			<p class="text-sm">
				<span class="font-bold">Dépôt de garantie :</span> 0 € (Votre carte de débit/crédit sera
				utilisée pour garantir votre réservation. )
			</p>

			<p class="text-sm">
				<span class="font-bold">Solde :</span> Le solde de {{ cartStore.getTotal }} € est payable
				sur place à l'arrivée.
			</p>

			<p class="text-sm">
				<span class="font-bold">Conditions d'annulation :</span> Si annulée ou en cas de non
				présentation à l'hôtel, 100% de la réservation sont facturés et non remboursables.
			</p>
		</div>

		<Button
			class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white disabled:cursor-not-allowed disabled:opacity-50 lg:w-auto lg:px-10"
			:disabled="!isFormValid"
			@click="handlePay"
			>Continuer</Button
		>
	</div>
</template>
