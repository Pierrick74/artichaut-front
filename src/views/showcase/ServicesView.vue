<script lang="ts">
import interieurHotel from '@/assets/photo/interieur_hotel.jpeg'
import ShowcaseHero from '@/components/showcase/ShowcaseHero.vue'
import ShowcaseIntro from '@/components/showcase/ShowcaseIntro.vue'
import FeatureRow from '@/components/showcase/FeatureRow.vue'
import AmenitiesSection from '@/components/showcase/AmenitiesSection.vue'
import ShowcaseCta from '@/components/showcase/ShowcaseCta.vue'
import { serviceHighlights, serviceAmenities } from '@/data/services'
import { useHead } from '@unhead/vue'

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '')

export default {
	name: 'ServicesView',
	components: { ShowcaseHero, ShowcaseIntro, FeatureRow, AmenitiesSection, ShowcaseCta },
	setup() {
		useHead({
			title: "Nos services — L'Artichaut Hôtel",
			meta: [
				{ name: 'description', content: "Petit-déjeuner maison, spa, lounge, service en chambre… Découvrez tous les services de L'Artichaut pour un séjour d'exception." },
				{ property: 'og:title', content: "Nos services — L'Artichaut Hôtel" },
				{ property: 'og:description', content: "Du premier café à l'aube jusqu'au dernier verre au lounge, chaque service prolonge la même intention : prendre soin de vous." },
				{ property: 'og:type', content: 'website' },
				{ property: 'og:url', content: SITE_URL + '/services' },
				{ property: 'og:image', content: SITE_URL + '/og-rooms.webp' },
				{ property: 'og:image:width', content: '1408' },
				{ property: 'og:image:height', content: '768' },
				{ property: 'og:locale', content: 'fr_FR' },
				{ name: 'twitter:card', content: 'summary_large_image' },
				{ name: 'twitter:title', content: "Nos services — L'Artichaut Hôtel" },
				{ name: 'twitter:image', content: SITE_URL + '/og-rooms.webp' },
			],
			link: [{ rel: 'canonical', href: SITE_URL + '/services' }],
		})
	},
	data() {
		return {
			heroImage: interieurHotel,
			highlights: serviceHighlights,
			amenities: serviceAmenities,
		}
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
			image-alt="Intérieur de l'Hôtel Artichaut"
			eyebrow="Nos Services"
			title="L’art de recevoir"
			subtitle="Une attention discrète, des espaces dédiés au plaisir et au repos."
		/>

		<ShowcaseIntro
			eyebrow="Hôtel Artichaut"
			text="Au-delà des chambres, l’Artichaut cultive un art de vivre — du premier café à l’aube jusqu’au dernier verre au lounge, chaque service prolonge la même intention : prendre soin de vous."
		/>

		<section class="w-full px-6 pb-24">
			<div class="mx-auto flex max-w-6xl flex-col gap-24 md:gap-32">
				<FeatureRow
					v-for="(highlight, i) in highlights"
					:key="highlight.title"
					:icon="highlight.icon"
					:title="highlight.title"
					:subtitle="highlight.subtitle"
					:description="highlight.description"
					:hours="highlight.hours"
					:image="highlight.image"
					:reverse="i % 2 === 1"
				/>
			</div>
		</section>

		<AmenitiesSection
			eyebrow="Et aussi"
			title="Toutes les attentions du quotidien"
			:amenities="amenities"
		/>

		<ShowcaseCta
			eyebrow="Réserver votre séjour"
			title="Profitez de tous nos services lors de votre prochain séjour"
			button-label="Réserver"
			@action="goToBooking"
		/>
	</div>
</template>
