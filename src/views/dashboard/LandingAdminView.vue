<script lang="ts">
import { Button as UiButton } from '@/components/ui/button'
import { Input as UiInput } from '@/components/ui/input'
import { Textarea as UiTextarea } from '@/components/ui/textarea'
import { Label as UiLabel } from '@/components/ui/label'
import { useLandingContentStore } from '@/stores/landingContentStore'
import type { LandingAdvantage } from '@/stores/landingContentStore'

const ICON_CHOICES = [
	{ value: 'bed', label: 'Lit' },
	{ value: 'food', label: 'Restauration' },
	{ value: 'parking', label: 'Parking' },
	{ value: 'wifi', label: 'Wifi' },
	{ value: 'bag', label: 'Conciergerie' },
	{ value: 'spa', label: 'Spa' },
]

export default {
	components: { UiButton, UiInput, UiTextarea, UiLabel },
	setup() {
		const landingStore = useLandingContentStore()
		return { landingStore }
	},
	data() {
		return {
			iconChoices: ICON_CHOICES,
			successMessage: '',
		}
	},
	computed: {
		editorial() {
			return this.landingStore.editorial
		},
		reviewItems() {
			return this.landingStore.reviewItems
		},
		newsItems() {
			return this.landingStore.newsItems
		},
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
		addAdvantage() {
			this.editorial.advantages.items.push({
				icon: 'bed',
				title: '',
				description: '',
			} satisfies LandingAdvantage)
		},
		removeAdvantage(index: number) {
			this.editorial.advantages.items.splice(index, 1)
		},
	},
}
</script>

<template>
	<div class="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 p-6">
		<header class="flex items-center justify-between">
			<h1 class="text-brand-primary text-3xl font-bold">Édition de la landing</h1>
			<div class="flex items-center gap-4">
				<span v-if="successMessage" class="text-sm text-green-600">{{ successMessage }}</span>
				<span v-if="error" class="text-sm text-red-600">{{ error }}</span>
				<UiButton
					class="bg-brand-primary hover:bg-brand-hover rounded-md px-6 py-2 font-semibold text-white"
					:disabled="saving || loading"
					@click="handleSave"
				>
					{{ saving ? 'Enregistrement…' : 'Enregistrer' }}
				</UiButton>
			</div>
		</header>

		<div v-if="loading" class="text-center text-neutral-500">Chargement…</div>

		<template v-else>
			<!-- Bandeau promo -->
			<section class="border-brand-secondary bg-brand-fond flex flex-col gap-4 rounded-lg border p-6">
				<h2 class="text-brand-primary text-xl font-semibold">Bandeau promotionnel</h2>
				<label class="flex items-center gap-2 text-sm">
					<input v-model="editorial.promoBanner.enabled" type="checkbox" />
					Afficher le bandeau
				</label>
				<div class="flex flex-col gap-2">
					<UiLabel>Message</UiLabel>
					<UiInput v-model="editorial.promoBanner.message" />
				</div>
			</section>

			<!-- Hero -->
			<section class="border-brand-secondary bg-brand-fond flex flex-col gap-4 rounded-lg border p-6">
				<h2 class="text-brand-primary text-xl font-semibold">Bannière principale</h2>
				<div class="flex flex-col gap-2">
					<UiLabel>Titre</UiLabel>
					<UiInput v-model="editorial.hero.title" />
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Sous-titre</UiLabel>
					<UiInput v-model="editorial.hero.subtitle" />
				</div>
				<div class="grid gap-4 md:grid-cols-2">
					<div class="flex flex-col gap-2">
						<UiLabel>Bouton principal</UiLabel>
						<UiInput v-model="editorial.hero.primaryCta" />
					</div>
					<div class="flex flex-col gap-2">
						<UiLabel>Bouton secondaire</UiLabel>
						<UiInput v-model="editorial.hero.secondaryCta" />
					</div>
				</div>
			</section>

			<!-- Manifesto -->
			<section class="border-brand-secondary bg-brand-fond flex flex-col gap-4 rounded-lg border p-6">
				<h2 class="text-brand-primary text-xl font-semibold">Manifeste</h2>
				<div class="flex flex-col gap-2">
					<UiLabel>Sur-titre</UiLabel>
					<UiInput v-model="editorial.manifesto.kicker" />
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Texte</UiLabel>
					<UiTextarea v-model="editorial.manifesto.text" rows="4" />
				</div>
			</section>

			<!-- Advantages -->
			<section class="border-brand-secondary bg-brand-fond flex flex-col gap-4 rounded-lg border p-6">
				<div class="flex items-center justify-between">
					<h2 class="text-brand-primary text-xl font-semibold">Points forts</h2>
					<UiButton
						class="bg-brand-secondary hover:bg-brand-primary rounded-md px-4 py-1 text-sm text-white"
						@click="addAdvantage"
					>
						+ Ajouter
					</UiButton>
				</div>
				<div class="grid gap-4 md:grid-cols-2">
					<div class="flex flex-col gap-2">
						<UiLabel>Sur-titre</UiLabel>
						<UiInput v-model="editorial.advantages.kicker" />
					</div>
					<div class="flex flex-col gap-2">
						<UiLabel>Titre</UiLabel>
						<UiInput v-model="editorial.advantages.title" />
					</div>
				</div>
				<div class="flex flex-col gap-4">
					<div
						v-for="(item, i) in editorial.advantages.items"
						:key="i"
						class="flex flex-col gap-3 rounded-md border border-neutral-200 bg-white p-4"
					>
						<div class="flex items-center justify-between">
							<span class="text-sm font-semibold text-neutral-600">Point fort #{{ i + 1 }}</span>
							<button
								class="text-sm text-red-600 hover:underline"
								type="button"
								@click="removeAdvantage(i)"
							>
								Supprimer
							</button>
						</div>
						<div class="grid gap-3 md:grid-cols-3">
							<div class="flex flex-col gap-2">
								<UiLabel>Icône</UiLabel>
								<select
									v-model="item.icon"
									class="h-9 rounded-md border border-neutral-300 px-2 text-sm"
								>
									<option v-for="opt in iconChoices" :key="opt.value" :value="opt.value">
										{{ opt.label }}
									</option>
								</select>
							</div>
							<div class="flex flex-col gap-2 md:col-span-2">
								<UiLabel>Titre</UiLabel>
								<UiInput v-model="item.title" />
							</div>
						</div>
						<div class="flex flex-col gap-2">
							<UiLabel>Description</UiLabel>
							<UiInput v-model="item.description" />
						</div>
					</div>
				</div>
			</section>

			<!-- Reviews : kicker seul, items en lecture seule -->
			<section class="border-brand-secondary bg-brand-fond flex flex-col gap-4 rounded-lg border p-6">
				<h2 class="text-brand-primary text-xl font-semibold">Avis clients</h2>
				<p class="text-sm text-neutral-600">
					Les avis sont synchronisés automatiquement depuis les clients (avis publiés). Seul le
					sur-titre est éditable ici.
				</p>
				<div class="flex flex-col gap-2">
					<UiLabel>Sur-titre</UiLabel>
					<UiInput v-model="editorial.reviews.kicker" />
				</div>
				<div class="flex flex-col gap-2 text-sm text-neutral-700">
					<span class="font-semibold">Aperçu ({{ reviewItems.length }} avis affichés)</span>
					<ul class="flex flex-col gap-1">
						<li v-for="(r, i) in reviewItems" :key="i" class="truncate">
							« {{ r.title }} » — {{ r.name }} ({{ r.rating }}/5)
						</li>
						<li v-if="!reviewItems.length" class="text-neutral-500 italic">Aucun avis publié.</li>
					</ul>
				</div>
			</section>

			<!-- News : kicker + title éditables, items en lecture seule -->
			<section class="border-brand-secondary bg-brand-fond flex flex-col gap-4 rounded-lg border p-6">
				<h2 class="text-brand-primary text-xl font-semibold">Actualités</h2>
				<p class="text-sm text-neutral-600">
					Les actualités sont gérées dans la section dédiée du dashboard. Ici, seuls le sur-titre et
					le titre de la rubrique sont éditables.
				</p>
				<div class="grid gap-4 md:grid-cols-2">
					<div class="flex flex-col gap-2">
						<UiLabel>Sur-titre</UiLabel>
						<UiInput v-model="editorial.news.kicker" />
					</div>
					<div class="flex flex-col gap-2">
						<UiLabel>Titre</UiLabel>
						<UiInput v-model="editorial.news.title" />
					</div>
				</div>
				<div class="flex flex-col gap-2 text-sm text-neutral-700">
					<span class="font-semibold">Aperçu ({{ newsItems.length }} actualités publiées)</span>
					<ul class="flex flex-col gap-1">
						<li v-for="(n, i) in newsItems" :key="i" class="truncate">• {{ n.title }}</li>
						<li v-if="!newsItems.length" class="text-neutral-500 italic">
							Aucune actualité publiée.
						</li>
					</ul>
				</div>
			</section>
		</template>
	</div>
</template>
