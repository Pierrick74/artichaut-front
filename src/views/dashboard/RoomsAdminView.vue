<script lang="ts">
import AdminButton from '@/components/ui/AdminButton.vue'
import AdminPageHeader from '@/components/ui/AdminPageHeader.vue'
import AdminImageUpload from '@/components/ui/AdminImageUpload.vue'
import AdminListItem from '@/components/ui/AdminListItem.vue'
import { Input as UiInput } from '@/components/ui/input'
import { Label as UiLabel } from '@/components/ui/label'
import {
	RoomsTypeService,
	type RoomTypeDto,
	type RoomTypePayload,
} from '@/service/RoomsTypeService'

const emptyForm = (): RoomTypePayload => ({
	typeName: '',
	priceRoom: 0,
	capacityRoom: 1,
	sizeRoom: 0,
	imageUrl: '',
})

export default {
	components: { AdminButton, AdminPageHeader, AdminImageUpload, AdminListItem, UiInput, UiLabel },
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
	<div class="flex w-full flex-col gap-8">
		<AdminPageHeader title="Gestion des types de chambre" :success="success" :error="error">
			<AdminButton @click="startCreate">+ Nouveau type</AdminButton>
		</AdminPageHeader>

		<section v-if="showForm" class="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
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
				v-for="r in roomTypes"
				:key="r.idType"
				:image-url="r.imageUrl"
				:image-alt="r.typeName"
				@edit="startEdit(r)"
				@delete="handleDelete(r.idType)"
			>
				<span class="font-semibold text-neutral-800">{{ r.typeName }}</span>
				<div class="flex flex-wrap gap-3 text-sm text-neutral-600">
					<span>{{ r.priceRoom }} € / nuit</span>
					<span>·</span>
					<span>{{ r.capacityRoom }} pers.</span>
					<span>·</span>
					<span>{{ r.sizeRoom }} m²</span>
				</div>
			</AdminListItem>
			<p v-if="roomTypes.length === 0" class="text-center text-neutral-400 italic">
				Aucun type de chambre.
			</p>
		</div>
	</div>
</template>
