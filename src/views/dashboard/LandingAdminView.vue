<script lang="ts">
import AdminButton from '@/components/ui/AdminButton.vue'
import AdminSectionCard from '@/components/landing/admin/AdminSectionCard.vue'
import PromoBannerEdit from '@/components/landing/admin/PromoBannerEdit.vue'
import HeroEdit from '@/components/landing/admin/HeroEdit.vue'
import ManifestoEdit from '@/components/landing/admin/ManifestoEdit.vue'
import AdvantagesEdit from '@/components/landing/admin/AdvantagesEdit.vue'
import ReviewsEdit from '@/components/landing/admin/ReviewsEdit.vue'
import NewsEdit from '@/components/landing/admin/NewsEdit.vue'
import { useLandingContentStore } from '@/stores/landingContentStore'

export default {
	components: {
		AdminButton,
		AdminSectionCard,
		PromoBannerEdit,
		HeroEdit,
		ManifestoEdit,
		AdvantagesEdit,
		ReviewsEdit,
		NewsEdit,
	},
	setup() {
		return { landingStore: useLandingContentStore() }
	},
	data() {
		return {
			successMessage: '',
		}
	},
	computed: {
		loading(): boolean {
			return this.landingStore.loading
		},
		saving(): boolean {
			return this.landingStore.saving
		},
		error(): string {
			return this.landingStore.error
		},
	},
	async mounted() {
		if (!this.landingStore.loaded) {
			await this.landingStore.fetch()
		}
	},
	methods: {
		async handleSave() {
			this.successMessage = ''
			try {
				await this.landingStore.save()
				this.successMessage = 'Modifications enregistrées.'
				setTimeout(() => (this.successMessage = ''), 3000)
			} catch {
				// erreur affichée via this.error
			}
		},
	},
}
</script>

<template>
	<div class="flex w-full flex-col gap-8">
		<header class="flex items-center justify-between">
			<h1 class="text-brand-primary text-3xl font-bold">Édition de la landing</h1>
			<div class="flex items-center gap-4">
				<span v-if="successMessage" class="text-sm text-green-600">{{ successMessage }}</span>
				<span v-if="error" class="text-sm text-red-600">{{ error }}</span>
				<AdminButton
					:disabled="saving || loading"
					@click="handleSave"
				>
					{{ saving ? 'Enregistrement…' : 'Enregistrer' }}
				</AdminButton>
			</div>
		</header>

		<div v-if="loading" class="text-center text-neutral-500">Chargement…</div>

		<template v-else>
			<AdminSectionCard title="Bandeau promotionnel">
				<PromoBannerEdit />
			</AdminSectionCard>

			<AdminSectionCard title="Bannière principale">
				<HeroEdit />
			</AdminSectionCard>

			<AdminSectionCard title="Manifeste">
				<ManifestoEdit />
			</AdminSectionCard>

			<AdminSectionCard title="Points forts">
				<AdvantagesEdit />
			</AdminSectionCard>

			<AdminSectionCard title="Avis clients">
				<ReviewsEdit />
			</AdminSectionCard>

			<AdminSectionCard title="Actualités">
				<NewsEdit />
			</AdminSectionCard>
		</template>
	</div>
</template>
