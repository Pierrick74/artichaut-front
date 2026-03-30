<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import {Calendar } from '@/components/ui/calendar'
import {NumberField, NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,} from '@/components/ui/number-field'
import router from '@/router'
import ClientCounter from '@/components/ClientCounter.vue'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'



export default {
components: {Button,Calendar, NumberField, NumberFieldContent, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput, ClientCounter, Label, Input },
data() {
    return {
      adultes: 1,
      enfants: 0,
      bebes: 0,
    }
  },
	methods: {
		handleLogout() {
			const store = useAuthentificationStore()
			store.removeToken()
			router.push('/')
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

	<div class="flex flex-col items-center justify-center min-h-screen gap-6 bg-brand-fond">
	<div class="flex flex-col items-center justify-center min-h-screen gap-6">
<div class="my-calendar">
  <Calendar v-model="date" />
</div>


  <div class="flex flex-col gap-4 w-80">
<ClientCounter label="Adultes" v-model="adultes" :min="1" />
<ClientCounter label="Enfants" subtitle="Jusqu'à 12 ans" v-model="enfants" />
<ClientCounter label="Bébé" subtitle="Jusqu'à 3 ans" v-model="bebes" />
  </div>

  <div class="flex flex-col gap-1 w-80">
  <Label for="mon-champ">Promocode</Label>
  <Input id="mon-champ" placeholder="" />
</div>

<Button
  class="bg-brand-secondary hover:bg-brand-hover text-black  py-3 px-6 rounded-md w-80"
  @click=""
>
  Rechercher
</Button>
	</div>

	</div>
</template>
<style scoped>
.my-calendar :deep([data-selected]) {
  background-color: #8BA89A!important;
  color: white !important;
}
</style>