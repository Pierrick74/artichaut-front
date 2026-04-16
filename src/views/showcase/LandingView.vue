<script lang="ts">
import PromoBanner from '@/components/landing/PromoBanner.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import ManifestoSection from '@/components/landing/ManifestoSection.vue'
import AdvantagesSection from '@/components/landing/AdvantagesSection.vue'
import ReviewsSection from '@/components/landing/ReviewsSection.vue'
import NewsSection from '@/components/landing/NewsSection.vue'
import hotelVideo from '@/assets/hotel.mp4'
import { useLandingContentStore } from '@/stores/landingContentStore'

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
