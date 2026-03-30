<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import { Calendar } from '@/components/ui/calendar'
import {
	NumberField,
	NumberFieldContent,
	NumberFieldDecrement,
	NumberFieldIncrement,
	NumberFieldInput,
} from '@/components/ui/number-field'
import router from '@/router'
import ClientCounter from '@/components/ClientCounter.vue'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { bookingInfoStore } from '@/stores/bookingInfoStore'
import { defineStore } from '@/stores/bookingInfoStore'

export default {
	components: {
		Button,
		Calendar,
		NumberField,
		NumberFieldContent,
		NumberFieldDecrement,
		NumberFieldIncrement,
		NumberFieldInput,
		ClientCounter,
		Label,
		Input,
	},
	data() {
		return {
			adultes: 1,
			enfants: 0,
			bebes: 0,
    date: null as { start: Date, end: Date } | null,		}
	},
	methods: {

  handleRechercher() {
    const store = defineStore()
    store.setNombrePersonnes(this.adultes + this.enfants + this.bebes)
    store.setDates(this.date?.start ?? null, this.date?.end ?? null)

  },
},
	},
	computed: {
		name() {
			return useAuthentificationStore().name
		},
		surname() {
			return useAuthentificationStore().surname
		},
	},
}
</script>

<template>
	<div class="bg-brand-fond flex flex-col items-center justify-center gap-6">
		<div class="my-calendar">
			<Calendar v-model="date" />
		</div>

		<div class="flex w-80 flex-col gap-4">
			<ClientCounter label="Adultes" v-model="adultes" :min="1" />
			<ClientCounter label="Enfants" subtitle="Jusqu'à 12 ans" v-model="enfants" />
			<ClientCounter label="Bébé" subtitle="Jusqu'à 3 ans" v-model="bebes" />
		</div>

		<div class="flex w-80 flex-col gap-1">
			<Label for="mon-champ">Promocode</Label>
			<Input id="mon-champ" placeholder="" />
		</div>

		<Button
			class="bg-brand-secondary hover:bg-brand-hover w-80 rounded-md px-6 py-3 text-black"
			@click=""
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
