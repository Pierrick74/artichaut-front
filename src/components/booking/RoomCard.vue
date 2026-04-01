<script lang="ts">
import { Users, Expand, BedSingle, ChevronDown } from 'lucide-vue-next'
import type { PropType } from 'vue'
import type { RoomType } from '@/stores/roomsTypeStore'

const roomImages = import.meta.glob('@/assets/rooms/*', {
	eager: true,
	import: 'default',
}) as Record<string, string>

export default {
	components: { Users, Expand, BedSingle, ChevronDown },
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
			isLg: false,
			mediaQuery: null as MediaQueryList | null,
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
	mounted() {
		this.mediaQuery = window.matchMedia('(min-width: 1024px)')
		this.isLg = this.mediaQuery.matches
		this.mediaQuery.addEventListener('change', this.onMediaChange)
	},
	beforeUnmount() {
		this.mediaQuery?.removeEventListener('change', this.onMediaChange)
	},
	computed: {
		bedCount(): number {
			return Math.ceil(this.roomType.capacityRoom / 2)
		},
		roomImage(): string {
			const match = Object.entries(roomImages).find(([path]) =>
				path.toLowerCase().includes(this.roomType.typeName.toLowerCase()),
			)
			const fallback = Object.entries(roomImages).find(([path]) =>
				path.toLowerCase().includes('default'),
			)
			return match ? match[1] : fallback ? fallback[1] : ''
		},
	},
	methods: {
		toggleDetails() {
			this.isDetailsOpen = !this.isDetailsOpen
		},
		onMediaChange(e: MediaQueryListEvent) {
			this.isLg = e.matches
		},
	},
}
</script>
<template>
	<div
		class="border-brand-secondary bg-brand-fond mx-3 flex w-full flex-col gap-3 rounded-lg border md:w-md lg:w-full lg:flex-row"
		:class="{ 'opacity-50 grayscale': !active }"
	>
		<img
			v-if="roomImage"
			:src="roomImage"
			:alt="roomType.typeName"
			class="h-48 w-full shrink-0 rounded-t-lg object-cover lg:h-auto lg:w-1/2 lg:rounded-t-none lg:rounded-l-lg lg:rounded-tl-lg"
		/>
		<span class="mb-2 flex flex-1 flex-col justify-between px-2 lg:px-4 lg:py-4">
			<h2 class="text-brand-primary text-lg font-bold">{{ roomType.typeName }}</h2>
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
			<button
				v-if="!isLg"
				class="text-brand-primary ml-auto flex cursor-pointer items-center gap-1 text-sm font-medium hover:underline"
				@click="toggleDetails"
			>
				Plus de détails
				<ChevronDown
					class="h-4 w-4 transition-transform duration-200"
					:class="{ 'rotate-180': isDetailsOpen }"
				/>
			</button>
			<div v-if="isDetailsOpen || isLg" class="pt-3 text-sm text-gray-600">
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
			<div class="my-4">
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
				class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
				@click="$emit('select', roomType)"
			>
				{{ active ? 'Reserver' : 'Indisponible' }}
			</Button>
		</span>
	</div>
</template>
