<script lang="ts">
import { Button as UiButton } from '@/components/ui/button'
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { NewsService, type NewsDto, type NewsPayload } from '@/service/NewsService'

const emptyForm = (): NewsPayload => ({
	newsTitle: '',
	newsText: '',
	publicationDate: null,
	isPublished: false,
	imageUrl: '',
})

export default {
	components: { UiButton, UiInput, UiLabel },
	data() {
		return {
			news: [] as NewsDto[],
			form: emptyForm(),
			editingId: null as number | null,
			showForm: false,
			loading: false,
			uploading: false,
			saving: false,
			error: '',
			success: '',
		}
	},
	async mounted() {
		await this.fetchNews()
	},
	methods: {
		async fetchNews() {
			this.loading = true
			try {
				const res = await NewsService.getAll()
				this.news = res.data
			} catch {
				this.error = 'Impossible de charger les actualités'
			} finally {
				this.loading = false
			}
		},
		startCreate() {
			this.editingId = null
			this.form = emptyForm()
			this.showForm = true
			this.error = ''
			this.success = ''
		},
		startEdit(n: NewsDto) {
			this.editingId = n.id
			this.form = {
				newsTitle: n.newsTitle,
				newsText: n.newsText,
				publicationDate: n.publicationDate,
				isPublished: n.isPublished,
				imageUrl: n.imageUrl,
			}
			this.showForm = true
			this.error = ''
			this.success = ''
		},
		cancelEdit() {
			this.editingId = null
			this.form = emptyForm()
			this.showForm = false
		},
		async handleImageUpload(event: Event) {
			const file = (event.target as HTMLInputElement).files?.[0]
			if (!file) return
			this.uploading = true
			try {
				const res = await NewsService.uploadImage(file)
				this.form.imageUrl = res.data.imageUrl
			} catch {
				this.error = "Échec de l'upload de l'image"
			} finally {
				this.uploading = false
			}
		},
		async handleSave() {
			this.saving = true
			this.error = ''
			this.success = ''
			try {
				if (this.editingId !== null) {
					await NewsService.update(this.editingId, this.form)
				} else {
					await NewsService.create(this.form)
				}
				this.success = 'Actualité enregistrée.'
				this.cancelEdit()
				await this.fetchNews()
				setTimeout(() => (this.success = ''), 3000)
			} catch {
				this.error = "Échec de l'enregistrement"
			} finally {
				this.saving = false
			}
		},
		async handleDelete(id: number) {
			if (!confirm('Supprimer cette actualité ?')) return
			try {
				await NewsService.deleteById(id)
				await this.fetchNews()
			} catch {
				this.error = 'Échec de la suppression'
			}
		},
	},
}
</script>

<template>
	<div class="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 p-6">
		<header class="flex items-center justify-between">
			<h1 class="text-brand-primary text-3xl font-bold">Gestion des actualités</h1>
			<div class="flex items-center gap-4">
				<span v-if="success" class="text-sm text-green-600">{{ success }}</span>
				<span v-if="error" class="text-sm text-red-600">{{ error }}</span>
				<UiButton
					class="bg-brand-primary hover:bg-brand-hover rounded-md px-6 py-2 font-semibold text-white"
					@click="startCreate"
				>
					+ Nouvelle actualité
				</UiButton>
			</div>
		</header>

		<!-- Formulaire création / édition -->
		<section
			v-if="showForm"
			class="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
		>
			<h2 class="mb-4 text-lg font-semibold text-neutral-800">
				{{ editingId !== null ? 'Modifier une actualité' : 'Nouvelle actualité' }}
			</h2>
			<div class="flex flex-col gap-4">
				<div class="flex flex-col gap-2">
					<UiLabel>Titre</UiLabel>
					<UiInput v-model="form.newsTitle" placeholder="Titre de l'actualité" />
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Texte</UiLabel>
					<textarea
						v-model="form.newsText"
						rows="4"
						class="w-full rounded-md border border-neutral-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400"
						placeholder="Contenu de l'actualité"
					/>
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Date de publication</UiLabel>
					<UiInput type="date" :model-value="form.publicationDate ?? ''" @update:model-value="form.publicationDate = $event || null" />
				</div>
				<div class="flex items-center gap-2">
					<input id="isPublished" type="checkbox" v-model="form.isPublished" class="h-4 w-4" />
					<UiLabel for="isPublished">Publié</UiLabel>
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Photo</UiLabel>
					<div v-if="form.imageUrl" class="mb-2">
						<img
							:src="$imageUrl(form.imageUrl)"
							alt="Aperçu"
							class="h-40 w-full rounded-md object-cover"
						/>
					</div>
					<input type="file" accept="image/*" @change="handleImageUpload" class="text-sm" />
					<span v-if="uploading" class="text-xs text-neutral-500">Upload en cours…</span>
				</div>
				<div class="flex gap-3">
					<UiButton
						class="bg-brand-primary hover:bg-brand-hover rounded-md px-6 py-2 font-semibold text-white disabled:opacity-50"
						:disabled="saving || uploading"
						@click="handleSave"
					>
						{{ saving ? 'Enregistrement…' : 'Enregistrer' }}
					</UiButton>
					<UiButton
						class="rounded-md border border-neutral-300 px-6 py-2 font-semibold text-neutral-700 hover:bg-neutral-100"
						@click="cancelEdit"
					>
						Annuler
					</UiButton>
				</div>
			</div>
		</section>

		<!-- Liste -->
		<div v-if="loading" class="text-center text-neutral-500">Chargement…</div>

		<div v-else class="flex flex-col gap-4">
			<div
				v-for="n in news"
				:key="n.id"
				class="flex items-start gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm"
			>
				<img
					v-if="n.imageUrl"
					:src="$imageUrl(n.imageUrl)"
					:alt="n.newsTitle"
					class="h-24 w-32 shrink-0 rounded-md object-cover"
				/>
				<div
					v-else
					class="flex h-24 w-32 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-xs text-neutral-400"
				>
					Pas de photo
				</div>
				<div class="flex flex-1 flex-col gap-1">
					<div class="flex items-center gap-2">
						<span class="font-semibold text-neutral-800">{{ n.newsTitle }}</span>
						<span
							:class="
								n.isPublished
									? 'bg-green-100 text-green-700'
									: 'bg-neutral-100 text-neutral-500'
							"
							class="rounded-full px-2 py-0.5 text-xs font-medium"
						>
							{{ n.isPublished ? 'Publié' : 'Brouillon' }}
						</span>
					</div>
					<p class="line-clamp-2 text-sm text-neutral-600">{{ n.newsText }}</p>
					<span v-if="n.publicationDate" class="text-xs text-neutral-400">{{
						n.publicationDate
					}}</span>
				</div>
				<div class="flex shrink-0 flex-col gap-2">
					<UiButton
						class="rounded-md border border-neutral-300 px-4 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
						@click="startEdit(n)"
					>
						Modifier
					</UiButton>
					<UiButton
						class="rounded-md border border-red-200 px-4 py-1 text-sm font-medium text-red-600 hover:bg-red-50"
						@click="handleDelete(n.id)"
					>
						Supprimer
					</UiButton>
				</div>
			</div>
			<p v-if="news.length === 0" class="text-center italic text-neutral-400">
				Aucune actualité.
			</p>
		</div>
	</div>
</template>
