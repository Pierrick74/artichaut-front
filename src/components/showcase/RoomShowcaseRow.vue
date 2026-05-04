<script lang="ts">
import type { PropType } from 'vue'
import { Users, Expand, BedSingle } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import type { RoomType } from '@/stores/roomsTypeStore'
import defaultRoomImage from '@/assets/rooms/default.webp'

export default {
	name: 'RoomShowcaseRow',
	components: { Users, Expand, BedSingle, Button },
	props: {
		roomType: { type: Object as PropType<RoomType>, required: true },
		reverse: { type: Boolean, default: false },
	},
	emits: ['select'],
	computed: {
		bedCount(): number {
			return Math.ceil(this.roomType.capacityRoom / 2)
		},
		imageSrc(): string {
			return this.roomType.imageUrl ? this.$imageUrl(this.roomType.imageUrl) : defaultRoomImage
		},
	},
}
</script>

<template>
	<div
		class="flex flex-col items-center gap-10 md:gap-20"
		:class="reverse ? 'md:flex-row-reverse' : 'md:flex-row'"
	>
		<div
			class="flex flex-1 flex-col justify-center gap-5 md:max-w-md"
			:class="reverse ? 'items-start' : 'md:items-end'"
		>
			<span class="text-[0.7rem] tracking-[0.35em] text-neutral-500 uppercase">
				À partir de {{ roomType.priceRoom }} € / nuit
			</span>
			<h2 class="font-serif text-3xl font-light text-neutral-900 md:text-4xl">
				{{ roomType.typeName }}
			</h2>
			<div class="bg-brand-primary/40 h-px w-12"></div>
			<ul
				class="flex flex-col gap-3 text-base text-neutral-600 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-3 xl:gap-x-5"
				:class="reverse ? 'items-start' : 'md:items-end'"
			>
				<li class="flex items-center gap-3">
					<Users class="text-brand-primary h-5 w-5" :stroke-width="1.4" />
					<span>Jusqu'à {{ roomType.capacityRoom }} personnes</span>
				</li>
				<li class="flex items-center gap-3">
					<Expand class="text-brand-primary h-5 w-5" :stroke-width="1.4" />
					<span>{{ roomType.sizeRoom }} m²</span>
				</li>
				<li class="flex items-center gap-3">
					<BedSingle class="text-brand-primary h-5 w-5" :stroke-width="1.4" />
					<span>{{ bedCount }} lit{{ bedCount > 1 ? 's' : '' }} queen-size</span>
				</li>
			</ul>
			<Button
				class="bg-brand-primary hover:bg-brand-hover mt-4 w-full rounded-md px-8 py-3 text-sm font-medium tracking-[0.2em] text-white uppercase sm:w-auto"
				@click="$emit('select', roomType)"
			>
				Réserver
			</Button>
		</div>
		<div
			class="flex flex-1 items-center justify-center"
			:class="reverse ? 'md:justify-start' : 'md:justify-end'"
		>
			<img
				:src="imageSrc"
				:alt="roomType.typeName"
				loading="lazy"
				decoding="async"
				class="aspect-4/5 w-full max-w-lg object-cover md:max-w-md"
			/>
		</div>
	</div>
</template>
