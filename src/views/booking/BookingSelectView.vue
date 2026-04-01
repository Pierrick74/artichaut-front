<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import { RangeCalendar } from '@/components/ui/range-calendar'
import router from '@/router'
import ClientCounter from '@/components/ClientCounter.vue'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { useCartStore } from '@/stores/cartStore'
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
	data() {
		return {
			adultes: 1,
			enfants: 0,
			bebes: 0,
			date: null as DateRange | null,
		}
	},
	methods: {
		handleRechercher() {
			const store = useCartStore()

			const dateDebut = this.date?.start
				? toISODate(this.date.start.toDate(getLocalTimeZone()))
				: ''
			const dateFin = this.date?.end
				? toISODate(this.date.end.toDate(getLocalTimeZone()))
				: ''

			store.setNombrePersonnes(this.adultes + this.enfants + this.bebes)
			store.setDates(dateDebut, dateFin)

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
	},
}
</script>

<template>
	<div class="bg-brand-fond flex w-full flex-col items-center justify-center gap-6">
		<div class="my-calendar">
			<RangeCalendar v-model="date" />
		</div>

		<div class="flex w-full max-w-md flex-col gap-4">
			<ClientCounter label="Adultes" v-model="adultes" :min="1" />
			<ClientCounter label="Enfants" subtitle="Jusqu'à 12 ans" v-model="enfants" />
			<ClientCounter label="Bébé" subtitle="Jusqu'à 3 ans" v-model="bebes" />
		</div>

		<div class="flex w-full max-w-md flex-col gap-1">
			<Label for="mon-champ">Promocode</Label>
			<Input id="mon-champ" placeholder="" />
		</div>

		<Button
			class="bg-brand-secondary hover:bg-brand-hover w-full max-w-md rounded-md px-6 py-3 text-black"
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
