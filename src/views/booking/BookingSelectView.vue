<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import { RangeCalendar } from '@/components/ui/range-calendar'
import router from '@/router'
import ClientCounter from '@/components/ClientCounter.vue'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useCartStore } from '@/stores/cartStore'
import { PromocodeService } from '@/service/PromocodeService'
import { toISODate } from '@/plugins/dateUtils'
import type { DateRange } from 'reka-ui'
import { getLocalTimeZone } from '@internationalized/date'

export default {
	components: {
		Button,
		RangeCalendar,
		ClientCounter,
		Label,
		Input,
	},
	setup() {
		const cartStore = useCartStore()
		return { cartStore }
	},
	data() {
		return {
			adultes: 1,
			enfants: 0,
			bebes: 0,
			date: null as DateRange | null,
			promocode: '',
			promocodeStatut: null as 'valide' | 'invalide' | null,
			promocodeChargement: false,
		}
	},
	methods: {
		async verifierPromocode() {
			const code = this.promocode.trim()
			if (!code) {
				this.promocodeStatut = null
				this.cartStore.clearPromocode()
				return
			}
			this.promocodeChargement = true
			try {
				const response = await PromocodeService.getByName(code)
				this.cartStore.setPromocode(response.data)
				this.promocodeStatut = 'valide'
			} catch {
				this.cartStore.clearPromocode()
				this.promocodeStatut = 'invalide'
			} finally {
				this.promocodeChargement = false
			}
		},
		handleRechercher() {
			this.hasTriedSubmit = true
			const store = bookingInfoStore()

			if (!this.date || !this.date.start || !this.date.end) {
				alert('Veuillez sélectionner une période avant de continuer')
				return
			}

			const dateDebut = this.date?.start
				? toISODate(this.date.start.toDate(getLocalTimeZone()))
				: ''
			const dateFin = this.date?.end ? toISODate(this.date.end.toDate(getLocalTimeZone())) : ''

			store.setNombrePersonnes(this.adultes + this.enfants + this.bebes)
			store.setDates(dateDebut, dateFin)

			console.log('STORE bookingInfo:', {
				dateDebut: store.dateDebut,
				dateFin: store.dateFin,
				nombrePersonnes: store.nombrePersonnes,
			})

			router.push({ name: 'selection-chambre' })
		},
	},

	computed: {
		name() {
			return useAuthentificationStore().user?.name ?? ''
		},
		surname() {
			return useAuthentificationStore().user?.surname ?? ''
		},
		isDateValid() {
			return !!this.date?.start && !!this.date?.end
		},
	},
}
</script>

<template>
	<div class="bg-brand-fond min-h-screen w-full px-4 py-6 sm:px-6 md:py-8 lg:px-8">
		<div class="mx-auto flex w-full max-w-md flex-col items-center gap-6">
			<div class="my-calendar flex w-full justify-center overflow-x-auto">
				<RangeCalendar v-model="date" />
			</div>

			<div class="flex w-full flex-col gap-4">
				<ClientCounter label="Adultes" v-model="adultes" :min="1" />
				<ClientCounter label="Enfants" subtitle="Jusqu'à 12 ans" v-model="enfants" />
				<ClientCounter label="Bébé" subtitle="Jusqu'à 3 ans" v-model="bebes" />
			</div>

			<div class="flex w-full flex-col gap-1">
				<Label for="mon-champ">Promocode</Label>
				<Input id="mon-champ" placeholder="" />
			</div>

			<p v-if="hasTriedSubmit && !isDateValid" class="w-full text-sm text-red-500">
				Veuillez sélectionner une période
			</p>
			<div class="flex w-full max-w-md flex-col gap-1">
				<Label for="mon-champ">Promocode</Label>
				<Input id="mon-champ" v-model="promocode" placeholder="" @blur="verifierPromocode" />
				<p v-if="promocodeChargement" class="text-sm text-gray-500">Vérification...</p>
				<p v-else-if="promocodeStatut === 'valide'" class="text-sm text-green-600">Code valide</p>
				<p v-else-if="promocodeStatut === 'invalide'" class="text-sm text-red-500">Code invalide</p>
			</div>

			<Button
				class="bg-brand-secondary hover:bg-brand-hover w-full rounded-md px-6 py-3 text-black disabled:cursor-not-allowed disabled:opacity-50"
				@click="handleRechercher"
			>
				Rechercher
			</Button>
		</div>
	</div>
</template>

<style scoped>
.my-calendar :deep([data-selected]) {
	background-color: #8ba89a !important;
	color: white !important;
}
</style>
