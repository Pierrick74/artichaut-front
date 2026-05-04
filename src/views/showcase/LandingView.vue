<script lang="ts">
import PromoBanner from '@/components/landing/PromoBanner.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import ManifestoSection from '@/components/landing/ManifestoSection.vue'
import AdvantagesSection from '@/components/landing/AdvantagesSection.vue'
import ReviewsSection from '@/components/landing/ReviewsSection.vue'
import NewsSection from '@/components/landing/NewsSection.vue'
import hotelVideo from '@/assets/hotel.mp4'
import { useLandingContentStore } from '@/stores/landingContentStore'
import { useHead } from '@unhead/vue'

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '')

export default {
	components: {
		PromoBanner,
		HeroSection,
		ManifestoSection,
		AdvantagesSection,
		ReviewsSection,
		NewsSection,
	},
	setup() {
		const landingStore = useLandingContentStore()
		useHead({
			title: "L'Artichaut — Hôtel de charme",
			meta: [
				{ name: 'description', content: "Découvrez L'Artichaut, hôtel de charme au cœur de la ville. Chambres élégantes, services raffinés et accueil personnalisé. Réservez votre séjour en ligne." },
				{ property: 'og:title', content: "L'Artichaut — Hôtel de charme" },
				{ property: 'og:description', content: "Un hôtel boutique pensé pour votre confort : chambres uniques, petit-déjeuner maison et service attentionné." },
				{ property: 'og:type', content: 'website' },
				{ property: 'og:url', content: SITE_URL + '/' },
				{ property: 'og:image', content: SITE_URL + '/og-home.webp' },
				{ property: 'og:image:width', content: '1408' },
				{ property: 'og:image:height', content: '768' },
				{ property: 'og:locale', content: 'fr_FR' },
				{ name: 'twitter:card', content: 'summary_large_image' },
				{ name: 'twitter:title', content: "L'Artichaut — Hôtel de charme" },
				{ name: 'twitter:description', content: "Un hôtel boutique pensé pour votre confort." },
				{ name: 'twitter:image', content: SITE_URL + '/og-home.webp' },
			],
			link: [{ rel: 'canonical', href: SITE_URL + '/' }],
		})
		return { landingStore }
	},
	data() {
		return { hotelVideo }
	},
	computed: {
		content() {
			return this.landingStore.content
		},
	},
	async mounted() {
		if (!this.landingStore.loaded) {
			await this.landingStore.fetch()
		}
	},
}
</script>

<template>
	<div class="flex w-full flex-col">
		<PromoBanner v-if="content.promoBanner.enabled" :message="content.promoBanner.message" />
		<HeroSection
			:video-src="hotelVideo"
			:title="content.hero.title"
			:subtitle="content.hero.subtitle"
			:primary-cta="content.hero.primaryCta"
			:secondary-cta="content.hero.secondaryCta"
		/>
		<ManifestoSection :kicker="content.manifesto.kicker" :text="content.manifesto.text" />
		<AdvantagesSection
			:kicker="content.advantages.kicker"
			:title="content.advantages.title"
			:advantages="content.advantages.items"
		/>
		<ReviewsSection :kicker="content.reviews.kicker" :reviews="content.reviews.items" />
		<NewsSection
			:kicker="content.news.kicker"
			:title="content.news.title"
			:news="content.news.items"
		/>
	</div>
</template>
