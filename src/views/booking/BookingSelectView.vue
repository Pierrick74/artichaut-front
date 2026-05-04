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
import { getLocalTimeZone, today } from '@internationalized/date'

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
			const dateDebut = this.date?.start
				? toISODate(this.date.start.toDate(getLocalTimeZone()))
				: ''
			const dateFin = this.date?.end ? toISODate(this.date.end.toDate(getLocalTimeZone())) : ''

			this.cartStore.setNombrePersonnes(this.adultes + this.enfants + this.bebes)
			this.cartStore.setDates(dateDebut, dateFin)

			router.push({ name: 'selection-chambre' })
		},
	},

	computed: {
		name() {
			return useAuthentificationStore().user.name
		},
		surname() {
			return useAuthentificationStore().user.surname
		},
		aujourdHui() {
			return today(getLocalTimeZone())
		},
	},
}
</script>

<template>
	<div class="bg-brand-fond flex w-full flex-col items-center justify-center gap-6">
		<div class="my-calendar">
			<!-- @vue-ignore -->
			<RangeCalendar v-model="date" locale="fr-FR" :min-value="aujourdHui" />
		</div>

		<div class="flex w-full max-w-xs flex-col gap-4">
			<ClientCounter label="Adultes" v-model="adultes" :min="1" />
			<ClientCounter label="Enfants" subtitle="Jusqu'à 12 ans" v-model="enfants" />
			<ClientCounter label="Bébé" subtitle="Jusqu'à 3 ans" v-model="bebes" />
		</div>

		<div class="flex w-full max-w-xs flex-col gap-1">
			<Label for="mon-champ">Promocode</Label>
			<Input id="mon-champ" v-model="promocode" placeholder="" @blur="verifierPromocode" />
			<p v-if="promocodeChargement" class="text-sm text-gray-500">Vérification...</p>
			<p v-else-if="promocodeStatut === 'valide'" class="text-sm text-green-600">Code valide</p>
			<p v-else-if="promocodeStatut === 'invalide'" class="text-sm text-red-500">Code invalide</p>
		</div>

		<Button
			class="bg-brand-hover hover:bg-brand-primary text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white lg:w-auto lg:px-10"
			@click="handleRechercher"
		>
			Rechercher
		</Button>
	</div>
</template>
<style scoped>
.my-calendar :deep([data-selected]) {
	background-color: #8ba89a !important;
	color: white !important;
}
</style>
