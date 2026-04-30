<script lang="ts">
import { Users, Expand, BedSingle, ChevronDown } from 'lucide-vue-next'
import type { PropType } from 'vue'
import type { RoomType } from '@/stores/roomsTypeStore'
import Button from '@/components/ui/button/Button.vue'

export default {
	components: { Users, Expand, BedSingle, ChevronDown, Button },
	props: {
		roomType: {
			type: Object as PropType<RoomType>,
			required: true,
		},
		active: {
			type: Boolean,
			default: true,
		},
		availableCount: {
			type: Number,
			default: null,
		},
	},
	data() {
		return {
			isDetailsOpen: false,
			items: [
				'Non fumeur',
				'Climatisation',
				'Coffre-fort',
				'Téléphone',
				'Sèche cheveux',
				'Salle de bains privée',
			],
		}
	},
	computed: {
		bedCount(): number {
			return Math.ceil(this.roomType.capacityRoom / 2)
		},
	},
	methods: {
		toggleDetails() {
			this.isDetailsOpen = !this.isDetailsOpen
		},
	},
}
</script>
<template>
	<div
		class="border-brand-secondary bg-brand-fond flex w-full flex-col gap-3 rounded-lg border md:w-md lg:mx-3 lg:w-full lg:flex-row"
		:class="{ 'opacity-50 grayscale': !active }"
	>
		<img
			v-if="roomType.imageUrl"
			:src="$imageUrl(roomType.imageUrl)"
			:alt="roomType.typeName"
			class="h-35 w-full shrink-0 rounded-t-lg object-cover lg:h-auto lg:w-1/2 lg:rounded-t-none lg:rounded-l-lg lg:rounded-tl-lg"
		/>
		<span class="mb-2 flex flex-1 flex-col px-2 lg:px-4 lg:py-4">
			<div class="flex flex-col gap-2">
				<h2 class="text-brand-primary text-xl font-semibold tracking-tight">
					{{ roomType.typeName }}
				</h2>
				<div class="flex flex-wrap place-content-around gap-2">
					<span class="flex items-end gap-2">
						<Users />
						<p>{{ roomType.capacityRoom }}</p>
					</span>
					<span class="flex items-end gap-2">
						<Expand />
						<p>{{ roomType.sizeRoom }}</p>
					</span>
					<span class="flex items-end gap-2">
						<BedSingle />
						<p>{{ bedCount }} x Lit(s) queen-size</p>
					</span>
				</div>
			</div>
			<button
				class="text-brand-primary mt-3 ml-auto flex cursor-pointer items-center gap-1 text-sm font-medium hover:underline"
				@click="toggleDetails"
			>
				Plus de détails
				<ChevronDown
					class="h-4 w-4 transition-transform duration-200"
					:class="{ 'rotate-180': isDetailsOpen }"
				/>
			</button>
			<div v-if="isDetailsOpen" class="pt-3 text-sm text-gray-600">
				<div class="flex flex-wrap gap-2">
					<span
						v-for="item in items"
						:key="item"
						class="bg-brand-secondary/10 text-brand-primary rounded-full px-3 py-1 text-xs"
					>
						{{ item }}
					</span>
				</div>
			</div>
			<div class="my-4 mt-auto">
				<div>
					A partir de
					<span class="text-brand-primary text-lg font-bold">{{ roomType.priceRoom }} €</span>
				</div>
				<p
					v-if="availableCount !== null && availableCount <= 2 && availableCount > 0"
					class="text-sm font-semibold text-red-500"
				>
					Dernières disponibilités : {{ availableCount }} chambre{{ availableCount > 1 ? 's' : '' }}
				</p>
			</div>
			<Button
				:disabled="!active"
				class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-xl py-3 text-sm font-semibold tracking-widest hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
				@click="$emit('select', roomType)"
			>
				{{ active ? 'Réserver' : 'Indisponible' }}
			</Button>
		</span>
	</div>
</template>
