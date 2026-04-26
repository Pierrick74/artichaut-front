<script lang="ts">
import { Button as UiButton } from '@/components/ui/button'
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
	components: { UiButton, UiInput, UiLabel },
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
	<div class="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 p-6">
		<header class="flex items-center justify-between">
			<h1 class="text-brand-primary text-3xl font-bold">Gestion des options</h1>
			<div class="flex items-center gap-4">
				<span v-if="success" class="text-sm text-green-600">{{ success }}</span>
				<span v-if="error" class="text-sm text-red-600">{{ error }}</span>
				<UiButton
					class="bg-brand-primary hover:bg-brand-hover rounded-md px-6 py-2 font-semibold text-white"
					@click="startCreate"
				>
					+ Nouvelle option
				</UiButton>
			</div>
		</header>

		<!-- Formulaire création / édition -->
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
				v-for="o in options"
				:key="o.id"
				class="flex items-start gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm"
			>
				<img
					v-if="o.imageUrl"
					:src="$imageUrl(o.imageUrl)"
					:alt="o.nameOption"
					class="h-24 w-32 shrink-0 rounded-md object-cover"
				/>
				<div
					v-else
					class="flex h-24 w-32 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-xs text-neutral-400"
				>
					Pas de photo
				</div>
				<div class="flex flex-1 flex-col gap-1">
					<span class="font-semibold text-neutral-800">{{ o.nameOption }}</span>
					<div class="flex flex-wrap gap-3 text-sm text-neutral-600">
						<span>{{ o.priceOption }} €</span>
						<span>·</span>
						<span>{{ priceModeLabel(o.priceMode) }}</span>
					</div>
					<p class="line-clamp-2 text-sm text-neutral-500">{{ o.description }}</p>
				</div>
				<div class="flex shrink-0 flex-col gap-2">
					<UiButton
						class="rounded-md border border-neutral-300 px-4 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
						@click="startEdit(o)"
					>
						Modifier
					</UiButton>
					<UiButton
						class="rounded-md border border-red-200 px-4 py-1 text-sm font-medium text-red-600 hover:bg-red-50"
						@click="handleDelete(o.id)"
					>
						Supprimer
					</UiButton>
				</div>
			</div>
			<p v-if="options.length === 0" class="text-center italic text-neutral-400">
				Aucune option.
			</p>
		</div>
	</div>
</template>
