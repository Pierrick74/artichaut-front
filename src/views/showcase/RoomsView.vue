<script lang="ts">
import interieurHotel from '@/assets/photo/interieur_hotel.jpeg'
import ShowcaseHero from '@/components/showcase/ShowcaseHero.vue'
import ShowcaseIntro from '@/components/showcase/ShowcaseIntro.vue'
import ShowcaseCta from '@/components/showcase/ShowcaseCta.vue'
import RoomShowcaseRow from '@/components/showcase/RoomShowcaseRow.vue'
import { useRoomsTypeStore } from '@/stores/roomsTypeStore'

export default {
	name: 'RoomsView',
	components: { ShowcaseHero, ShowcaseIntro, ShowcaseCta, RoomShowcaseRow },
	setup() {
		const roomsTypeStore = useRoomsTypeStore()
		return { roomsTypeStore }
	},
	data() {
		return {
			heroImage: interieurHotel,
		}
	},
	async created() {
		await this.roomsTypeStore.getAll()
	},
	computed: {
		rooms() {
			return [...this.roomsTypeStore.rooms].sort((a, b) => a.priceRoom - b.priceRoom)
		},
	},
	methods: {
		goToBooking() {
			this.$router.push('/booking/selection-date')
		},
	},
}
</script>

<template>
	<div class="-mx-6 -my-6 flex w-screen max-w-none flex-col">
		<ShowcaseHero
			:image="heroImage"
			image-alt="Chambres de l'Hôtel Artichaut"
			eyebrow="Nos Chambres"
			title="Un écrin pour chaque voyageur"
			subtitle="Des chambres pensées pour le repos et l'élégance, à l'image de notre maison."
		/>

		<ShowcaseIntro
			eyebrow="Hôtel Artichaut"
			text="Chacune de nos chambres conjugue confort, lumière et raffinement — un cocon discret où prolonger les plaisirs du séjour."
		/>

		<section class="w-full px-6 pb-24">
			<div class="mx-auto flex max-w-6xl flex-col gap-24 md:gap-32" data-testid="room-list">
				<RoomShowcaseRow
					v-for="(room, i) in rooms"
					:key="room.idType"
					:room-type="room"
					:reverse="i % 2 === 1"
					@select="goToBooking"
				/>
			</div>
		</section>

		<ShowcaseCta
			eyebrow="Réserver votre séjour"
			title="Trouvez la chambre qui vous correspond"
			button-label="Réserver"
			@action="goToBooking"
		/>
	</div>
</template>
