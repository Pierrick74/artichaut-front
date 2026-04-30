import { defineStore } from 'pinia'
import { LandingContentService } from '@/service/LandingContentService'
import { ReviewService } from '@/service/ReviewService'
import { NewsService } from '@/service/NewsService'

export interface LandingAdvantage {
	icon: string
	title: string
	description: string
}

export interface LandingReview {
	title: string
	description: string
	rating: number
	name: string
	avatar: string
}

export interface LandingNewsItem {
	title: string
	description: string
	imageUrl: string
	eventDate: string
}

export interface LandingEditorialContent {
	promoBanner: {
		enabled: boolean
		message: string
	}
	hero: {
		title: string
		subtitle: string
		primaryCta: string
		secondaryCta: string
	}
	manifesto: {
		kicker: string
		text: string
	}
	advantages: {
		kicker: string
		title: string
		items: LandingAdvantage[]
	}
	reviews: {
		kicker: string
	}
	news: {
		kicker: string
		title: string
	}
}

export interface LandingContent {
	promoBanner: LandingEditorialContent['promoBanner']
	hero: LandingEditorialContent['hero']
	manifesto: LandingEditorialContent['manifesto']
	advantages: LandingEditorialContent['advantages']
	reviews: LandingEditorialContent['reviews'] & { items: LandingReview[] }
	news: LandingEditorialContent['news'] & { items: LandingNewsItem[] }
}

function emptyEditorial(): LandingEditorialContent {
	return {
		promoBanner: { enabled: false, message: '' },
		hero: { title: '', subtitle: '', primaryCta: '', secondaryCta: '' },
		manifesto: { kicker: '', text: '' },
		advantages: { kicker: '', title: '', items: [] },
		reviews: { kicker: '' },
		news: { kicker: '', title: '' },
	}
}

function compose(
	editorial: LandingEditorialContent,
	reviewItems: LandingReview[],
	newsItems: LandingNewsItem[],
): LandingContent {
	return {
		promoBanner: editorial.promoBanner,
		hero: editorial.hero,
		manifesto: editorial.manifesto,
		advantages: editorial.advantages,
		reviews: { kicker: editorial.reviews.kicker, items: reviewItems },
		news: { kicker: editorial.news.kicker, title: editorial.news.title, items: newsItems },
	}
}

export const useLandingContentStore = defineStore('landingContent', {
	state: () => ({
		editorial: emptyEditorial(),
		reviewItems: [] as LandingReview[],
		newsItems: [] as LandingNewsItem[],
		loaded: false,
		loading: false,
		saving: false,
		error: '' as string,
	}),
	getters: {
		content(state): LandingContent {
			return compose(state.editorial, state.reviewItems, state.newsItems)
		},
	},
	actions: {
		async fetch() {
			this.loading = true
			this.error = ''
			try {
				const [contentRes, reviewsRes, newsRes] = await Promise.all([
					LandingContentService.get().catch(() => null),
					ReviewService.getPublished(3).catch(() => null),
					NewsService.getAll().catch(() => null),
				])
				if (contentRes?.data) this.editorial = contentRes.data
				this.reviewItems = (reviewsRes?.data ?? []).map((r) => ({
					title: r.title ?? '',
					description: r.text ?? '',
					rating: r.note ?? 5,
					name: r.displayName ?? '',
					avatar: '',
				}))
				this.newsItems = (newsRes?.data ?? [])
					.filter((n) => n.isPublished)
					.map((n) => ({
						title: n.newsTitle ?? '',
						description: n.newsText ?? '',
						imageUrl: n.imageUrl ?? '',
						eventDate: n.eventDate ?? '',
					}))
				this.loaded = true
			} catch (e) {
				this.error = 'Impossible de charger le contenu de la landing'
				console.error(e)
			} finally {
				this.loading = false
			}
		},
		async save() {
			this.saving = true
			this.error = ''
			try {
				const response = await LandingContentService.update(this.editorial)
				if (response.data) this.editorial = response.data
			} catch (e) {
				this.error = 'Échec de la sauvegarde'
				console.error(e)
				throw e
			} finally {
				this.saving = false
			}
		},
		async uploadImage(file: File): Promise<string> {
			const response = await LandingContentService.uploadImage(file)
			return response.data.imageUrl
		},
	},
})
