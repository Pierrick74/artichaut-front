<script lang="ts">
import { useCartStore } from '@/stores/cartStore'
import { Briefcase, ArrowRight, Users } from 'lucide-vue-next'

export default {
	components: { Briefcase, ArrowRight, Users },
	setup() {
		const store = useCartStore()
		return { store }
	},
	computed: {
		nombreDeNuits(): number {
			return (this as any).$calculateNights(this.store.beginDate, this.store.endDate)
		},
	},
}
</script>
<template>
	<div>
		<div>
			<Briefcase />
			<p>Votre séjour</p>
		</div>
		<p>Durée Total: {{ nombreDeNuits }} nuit{{ nombreDeNuits > 1 ? 's' : '' }}</p>
		<div>
			<div>
				<p>{{ store.beginDate }}</p>
				<p>Date d’arrivée 16:00</p>
			</div>
			<ArrowRight />
			<div>
				<p>{{ store.beginDate }}</p>
				<p>Date de départ 12:00</p>
			</div>
		</div>
		<div>
			<h2>Chambres</h2>
			<div>
				<p>1 x Chambre {{ store.selectedRoomType?.roomType.typeName }}</p>
				<p>{{ store.selectedRoomType?.roomType.priceRoom }} €</p>
			</div>
			<p><Users /> 2 adultes</p>
		</div>
		<div>
			<h2>Suppléments</h2>
			<div v-for="option in store.selectedOptions" :key="option.id">
				<p>{{ option.quantity }} x {{ option.nameOption }}</p>
				<p>{{ option.priceOption }} €</p>
			</div>
		</div>
		<div>
			<h2>Total</h2>
			<div></div>
			//TODO a finir
		</div>
	</div>
</template>
