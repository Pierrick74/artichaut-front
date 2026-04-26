<script lang="ts">
import AdminButton from '@/components/ui/AdminButton.vue'
import AdminPageHeader from '@/components/ui/AdminPageHeader.vue'
import AdminImageUpload from '@/components/ui/AdminImageUpload.vue'
import AdminListItem from '@/components/ui/AdminListItem.vue'
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { OptionService, PRICE_MODES, type OptionDto, type OptionPayload } from '@/service/OptionService'

const emptyForm = (): OptionPayload => ({
	nameOption: '',
	priceOption: 0,
	priceMode: 'PER_NIGHT',
	description: '',
	imageUrl: '',
})

export default {
	components: { AdminButton, AdminPageHeader, AdminImageUpload, AdminListItem, UiInput, UiLabel },
	data() {
		return {
			options: [] as OptionDto[],
			form: emptyForm(),
			editingId: null as number | null,
			showForm: false,
			loading: false,
			uploading: false,
			saving: false,
			error: '',
			success: '',
			priceModes: PRICE_MODES,
		}
	},
	async mounted() {
		await this.fetchOptions()
	},
	methods: {
		async fetchOptions() {
			this.loading = true
			try {
				const res = await OptionService.getAll()
				this.options = res.data
			} catch {
				this.error = 'Impossible de charger les options'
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
		startEdit(o: OptionDto) {
			this.editingId = o.id
			this.form = {
				nameOption: o.nameOption,
				priceOption: o.priceOption,
				priceMode: o.priceMode,
				description: o.description,
				imageUrl: o.imageUrl,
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
				const res = await OptionService.uploadImage(file)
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
					await OptionService.update(this.editingId, this.form)
				} else {
					await OptionService.create(this.form)
				}
				this.success = 'Option enregistrée.'
				this.cancelEdit()
				await this.fetchOptions()
				setTimeout(() => (this.success = ''), 3000)
			} catch {
				this.error = "Échec de l'enregistrement"
			} finally {
				this.saving = false
			}
		},
		async handleDelete(id: number) {
			if (!confirm('Supprimer cette option ?')) return
			try {
				await OptionService.deleteById(id)
				await this.fetchOptions()
			} catch {
				this.error = 'Échec de la suppression'
			}
		},
		priceModeLabel(mode: string): string {
			return PRICE_MODES.find((m) => m.value === mode)?.label ?? mode
		},
	},
}
</script>

<template>
	<div class="flex w-full flex-col gap-8">
		<AdminPageHeader title="Gestion des options" :success="success" :error="error">
			<AdminButton @click="startCreate">+ Nouvelle option</AdminButton>
		</AdminPageHeader>

		<section
			v-if="showForm"
			class="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
		>
			<h2 class="mb-4 text-lg font-semibold text-neutral-800">
				{{ editingId !== null ? 'Modifier une option' : 'Nouvelle option' }}
			</h2>
			<div class="flex flex-col gap-4">
				<div class="flex flex-col gap-2">
					<UiLabel>Nom de l'option</UiLabel>
					<UiInput v-model="form.nameOption" placeholder="Ex : Petit-déjeuner, Spa…" />
				</div>
				<div class="flex flex-col gap-2">
					<UiLabel>Description</UiLabel>
					<textarea
						v-model="form.description"
						rows="3"
						class="w-full rounded-md border border-neutral-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400"
						placeholder="Description de l'option"
					/>
				</div>
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div class="flex flex-col gap-2">
						<UiLabel>Prix (€)</UiLabel>
						<UiInput type="number" min="0" step="0.01" v-model.number="form.priceOption" />
					</div>
					<div class="flex flex-col gap-2">
						<UiLabel>Mode de tarification</UiLabel>
						<select
							v-model="form.priceMode"
							class="w-full rounded-md border border-neutral-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-neutral-400"
						>
							<option v-for="m in priceModes" :key="m.value" :value="m.value">
								{{ m.label }}
							</option>
						</select>
					</div>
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

		<div v-if="loading" class="text-center text-neutral-500">Chargement…</div>

		<div v-else class="flex flex-col gap-4">
			<AdminListItem
				v-for="o in options"
				:key="o.id"
				:image-url="o.imageUrl"
				:image-alt="o.nameOption"
				@edit="startEdit(o)"
				@delete="handleDelete(o.id)"
			>
				<span class="font-semibold text-neutral-800">{{ o.nameOption }}</span>
				<div class="flex flex-wrap gap-3 text-sm text-neutral-600">
					<span>{{ o.priceOption }} €</span>
					<span>·</span>
					<span>{{ priceModeLabel(o.priceMode) }}</span>
				</div>
				<p class="line-clamp-2 text-sm text-neutral-500">{{ o.description }}</p>
			</AdminListItem>
			<p v-if="options.length === 0" class="text-center italic text-neutral-400">Aucune option.</p>
		</div>
	</div>
</template>
