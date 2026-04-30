<script lang="ts">
import AdminButton from '@/components/ui/AdminButton.vue'
import AdminPageHeader from '@/components/ui/AdminPageHeader.vue'
import AdminImageUpload from '@/components/ui/AdminImageUpload.vue'
import AdminListItem from '@/components/ui/AdminListItem.vue'
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { NewsService, type NewsDto, type NewsPayload } from '@/service/NewsService'

const emptyForm = (): NewsPayload => ({
	newsTitle: '',
	newsText: '',
	eventDate: '',
	publicationDate: null,
	isPublished: false,
	imageUrl: '',
})

export default {
	components: { AdminButton, AdminPageHeader, AdminImageUpload, AdminListItem, UiInput, UiLabel },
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
				eventDate: n.eventDate,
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
	<div class="flex w-full flex-col gap-8">
		<AdminPageHeader title="Gestion des actualités" :success="success" :error="error">
			<AdminButton @click="startCreate">+ Nouvelle actualité</AdminButton>
		</AdminPageHeader>

		<section
			v-if="showForm"
			class="border-brand-light bg-brand-fond rounded-lg border p-6 shadow-sm"
		>
			<h2 class="text-brand-primary mb-4 text-lg font-semibold">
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
						class="border-brand-light focus:ring-brand-secondary w-full rounded-md border p-2 text-sm focus:ring-2 focus:outline-none"
						placeholder="Contenu de l'actualité"
					/>
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Date de l'événement</UiLabel>
					<UiInput type="date" v-model="form.eventDate" />
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Date de publication</UiLabel>
					<UiInput
						type="date"
						:model-value="form.publicationDate ?? ''"
						@update:model-value="form.publicationDate = ($event as string) || null"
					/>
				</div>
				<div class="flex items-center gap-2">
					<input id="isPublished" type="checkbox" v-model="form.isPublished" class="h-4 w-4" />
					<UiLabel for="isPublished">Publié</UiLabel>
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Photo</UiLabel>
					<AdminImageUpload
						:image-url="form.imageUrl"
						:uploading="uploading"
						@change="handleImageUpload"
					/>
				</div>
				<div class="flex gap-3">
					<AdminButton :disabled="saving || uploading" @click="handleSave">
						{{ saving ? 'Enregistrement…' : 'Enregistrer' }}
					</AdminButton>
					<AdminButton variant="outline" @click="cancelEdit">Annuler</AdminButton>
				</div>
			</div>
		</section>

		<div v-if="loading" class="text-brand-secondary text-center">Chargement…</div>

		<div v-else class="flex flex-col gap-4">
			<AdminListItem
				v-for="n in news"
				:key="n.id"
				:image-url="n.imageUrl"
				:image-alt="n.newsTitle"
				@edit="startEdit(n)"
				@delete="handleDelete(n.id)"
			>
				<div class="flex items-center gap-2">
					<span class="text-brand-primary font-semibold">{{ n.newsTitle }}</span>
					<span
						:class="
							n.isPublished
								? 'bg-green-100 text-green-700'
								: 'bg-brand-neutral text-brand-secondary'
						"
						class="rounded-full px-2 py-0.5 text-xs font-medium"
					>
						{{ n.isPublished ? 'Publié' : 'Brouillon' }}
					</span>
					<span v-if="n.publicationDate" class="text-brand-secondary text-xs">{{
						n.publicationDate
					}}</span>
				</div>
				<p class="text-brand-primary line-clamp-2 text-sm">{{ n.newsText }}</p>
				<span v-if="n.eventDate" class="text-brand-primary text-xs font-thin">{{
					n.eventDate
				}}</span>
			</AdminListItem>
			<p v-if="news.length === 0" class="text-brand-secondary text-center font-bold italic">
				Aucune actualité.
			</p>
		</div>
	</div>
</template>
