<script lang="ts">
import { Button as UiButton } from '@/components/ui/button'
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import { RoomsTypeService, type RoomTypeDto, type RoomTypePayload } from '@/service/RoomsTypeService'

const emptyForm = (): RoomTypePayload => ({
	typeName: '',
	priceRoom: 0,
	capacityRoom: 1,
	sizeRoom: 0,
	imageUrl: '',
})

export default {
	components: { UiButton, UiInput, UiLabel },
	data() {
		return {
			roomTypes: [] as RoomTypeDto[],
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
		await this.fetchRoomTypes()
	},
	methods: {
		async fetchRoomTypes() {
			this.loading = true
			try {
				const res = await RoomsTypeService.getAll()
				this.roomTypes = res.data
			} catch {
				this.error = 'Impossible de charger les types de chambre'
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
		startEdit(r: RoomTypeDto) {
			this.editingId = r.idType
			this.form = {
				typeName: r.typeName,
				priceRoom: r.priceRoom,
				capacityRoom: r.capacityRoom,
				sizeRoom: r.sizeRoom,
				imageUrl: r.imageUrl,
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
				const res = await RoomsTypeService.uploadImage(file)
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
					await RoomsTypeService.update(this.editingId, this.form)
				} else {
					await RoomsTypeService.create(this.form)
				}
				this.success = 'Type de chambre enregistré.'
				this.cancelEdit()
				await this.fetchRoomTypes()
				setTimeout(() => (this.success = ''), 3000)
			} catch {
				this.error = "Échec de l'enregistrement"
			} finally {
				this.saving = false
			}
		},
		async handleDelete(id: number) {
			if (!confirm('Supprimer ce type de chambre ?')) return
			try {
				await RoomsTypeService.deleteById(id)
				await this.fetchRoomTypes()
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
			<h1 class="text-brand-primary text-3xl font-bold">Gestion des types de chambre</h1>
			<div class="flex items-center gap-4">
				<span v-if="success" class="text-sm text-green-600">{{ success }}</span>
				<span v-if="error" class="text-sm text-red-600">{{ error }}</span>
				<UiButton
					class="bg-brand-primary hover:bg-brand-hover rounded-md px-6 py-2 font-semibold text-white"
					@click="startCreate"
				>
					+ Nouveau type
				</UiButton>
			</div>
		</header>

		<!-- Formulaire création / édition -->
		<section
			v-if="showForm"
			class="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
		>
			<h2 class="mb-4 text-lg font-semibold text-neutral-800">
				{{ editingId !== null ? 'Modifier un type de chambre' : 'Nouveau type de chambre' }}
			</h2>
			<div class="flex flex-col gap-4">
				<div class="flex flex-col gap-2">
					<UiLabel>Nom du type</UiLabel>
					<UiInput v-model="form.typeName" placeholder="Ex : Suite, Chambre double…" />
				</div>
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
					<div class="flex flex-col gap-2">
						<UiLabel>Prix / nuit (€)</UiLabel>
						<UiInput type="number" min="0" v-model.number="form.priceRoom" />
					</div>
					<div class="flex flex-col gap-2">
						<UiLabel>Capacité (personnes)</UiLabel>
						<UiInput type="number" min="1" v-model.number="form.capacityRoom" />
					</div>
					<div class="flex flex-col gap-2">
						<UiLabel>Surface (m²)</UiLabel>
						<UiInput type="number" min="0" v-model.number="form.sizeRoom" />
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
				v-for="r in roomTypes"
				:key="r.idType"
				class="flex items-start gap-4 rounded-lg border border-neutral-200 bg-white p-4 shadow-sm"
			>
				<img
					v-if="r.imageUrl"
					:src="$imageUrl(r.imageUrl)"
					:alt="r.typeName"
					class="h-24 w-32 shrink-0 rounded-md object-cover"
				/>
				<div
					v-else
					class="flex h-24 w-32 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-xs text-neutral-400"
				>
					Pas de photo
				</div>
				<div class="flex flex-1 flex-col gap-1">
					<span class="font-semibold text-neutral-800">{{ r.typeName }}</span>
					<div class="flex flex-wrap gap-3 text-sm text-neutral-600">
						<span>{{ r.priceRoom }} € / nuit</span>
						<span>·</span>
						<span>{{ r.capacityRoom }} pers.</span>
						<span>·</span>
						<span>{{ r.sizeRoom }} m²</span>
					</div>
				</div>
				<div class="flex shrink-0 flex-col gap-2">
					<UiButton
						class="rounded-md border border-neutral-300 px-4 py-1 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
						@click="startEdit(r)"
					>
						Modifier
					</UiButton>
					<UiButton
						class="rounded-md border border-red-200 px-4 py-1 text-sm font-medium text-red-600 hover:bg-red-50"
						@click="handleDelete(r.idType)"
					>
						Supprimer
					</UiButton>
				</div>
			</div>
			<p v-if="roomTypes.length === 0" class="text-center italic text-neutral-400">
				Aucun type de chambre.
			</p>
		</div>
	</div>
</template>
