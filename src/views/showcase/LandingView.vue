<script lang="ts">
import PromoBanner from '@/components/landing/PromoBanner.vue'
import HeroSection from '@/components/landing/HeroSection.vue'
import ManifestoSection from '@/components/landing/ManifestoSection.vue'
import AdvantagesSection from '@/components/landing/AdvantagesSection.vue'
import ReviewsSection from '@/components/landing/ReviewsSection.vue'
import NewsSection from '@/components/landing/NewsSection.vue'
import hotelVideo from '@/assets/hotel.mp4'

export default {
	components: {
		PromoBanner,
		HeroSection,
		ManifestoSection,
		AdvantagesSection,
		ReviewsSection,
		NewsSection,
	},
	data() {
		return { hotelVideo }
	},
}
</script>

<template>
	<div class="flex w-full flex-col">
		<PromoBanner />
		<HeroSection :video-src="hotelVideo" />
		<ManifestoSection />
		<AdvantagesSection />
		<ReviewsSection />
		<NewsSection />
	</div>
</template>
