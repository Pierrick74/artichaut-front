<script lang="ts">
import { useCartStore } from '@/stores/cartStore'
import { Briefcase, ArrowRight, Users } from 'lucide-vue-next'
import router from '@/router'
import { cn } from '@/lib/utils'

export default {
	components: { Briefcase, ArrowRight, Users },
	props: {
		isValidate: {
			type: Boolean,
			default: false,
		},
		isLight: {
			type: Boolean,
			default: false,
		},
		class: {
			type: String,
			default: '',
		},
	},
	setup() {
		const store = useCartStore()
		return { store }
	},
	computed: {
		nombreDeNuits(): number {
			return this.$calculateNights(this.store.beginDate, this.store.endDate)
		},
	},
	methods: {
		cn,
		removeRoom() {
			router.push({ name: 'selection-date' })
			return
		},
		removeOption(optionId: number) {
			const option = this.store.selectedOptions.find((o: any) => o.id === optionId)
			if (option) this.store.toggleOption(option)
		},
	},
}
</script>
<template>
	<div :class="cn('min-w-md space-y-6 rounded-xl bg-white p-6', $props.class)">
		<div class="flex items-center gap-3">
			<Briefcase class="h-7 w-7" />
			<h1 class="text-3xl font-bold">
				{{ isLight ? 'Séjour' : isValidate ? 'Séjour validé' : 'Votre séjour' }}
			</h1>
		</div>

		<p class="text-base text-gray-700">
			Durée total: {{ nombreDeNuits }} nuit{{ nombreDeNuits > 1 ? 's' : '' }}
		</p>

		<div v-if="!isLight" class="flex items-start justify-between gap-4">
			<div>
				<p class="text-xl font-bold">{{ $formatDate(store.beginDate) }}</p>
				<p class="text-sm text-gray-600">Date d'arrivée 16:00</p>
			</div>
			<ArrowRight class="mt-1 h-5 w-5 shrink-0 text-gray-600" />
			<div>
				<p class="text-xl font-bold">{{ $formatDate(store.endDate) }}</p>
				<p class="text-sm text-gray-600">Date de départ 12:00</p>
			</div>
		</div>

		<div class="space-y-2">
			<h2 class="text-xl font-bold">Chambres</h2>
			<div v-if="store.selectedRoomType">
				<div class="flex items-center justify-between">
					<p class="font-semibold">1 x Chambre {{ store.selectedRoomType.roomType.typeName }}</p>
					<p class="font-semibold">
						{{ store.selectedRoomType.roomType.priceRoom * nombreDeNuits }}€
					</p>
				</div>
				<div class="mt-1 flex items-center gap-1 text-gray-700">
					<Users class="h-4 w-4" />
					<span class="text-sm"
						>{{ store.nombrePersonnes }} personne{{ store.nombrePersonnes > 1 ? 's' : '' }}</span
					>
				</div>
				<button
					v-if="!isValidate"
					class="mt-1 text-sm text-gray-400 hover:text-gray-600"
					@click="removeRoom"
				>
					Supprimer
				</button>
			</div>
		</div>

		<div class="space-y-2" v-if="store.selectedOptions.length > 0">
			<h2 class="text-xl font-bold">Suppléments</h2>
			<div v-for="option in store.selectedOptions" :key="option.id" class="space-y-1">
				<div class="flex items-center justify-between">
					<p class="font-semibold">{{ option.quantity }} x {{ option.nameOption }}</p>
					<p class="font-semibold">{{ $calculateOptionTotal(option, nombreDeNuits) }}€</p>
				</div>
				<button
					v-if="!isValidate"
					class="text-sm text-gray-400 hover:text-gray-600"
					@click="removeOption(option.id)"
				>
					Supprimer
				</button>
			</div>
		</div>

		<div class="space-y-2 border-t pt-4">
			<h2 class="text-xl font-bold">Total</h2>
			<div v-if="store.promocode" class="space-y-1">
				<div class="flex items-center justify-between text-gray-600">
					<p class="text-sm">Sous-total</p>
					<p class="text-sm">{{ store.getTotalBeforePromo }}€</p>
				</div>
				<div class="flex items-center justify-between text-green-600">
					<p class="text-sm">
						Code promo "{{ store.promocode.name }}" ({{ store.promocode.reduction }}%)
					</p>
					<p class="text-sm">-{{ store.getDiscount }}€</p>
				</div>
			</div>
			<div class="flex justify-end">
				<p class="text-xl font-bold">{{ store.getTotal }}€</p>
			</div>
		</div>
	</div>
</template>
