<script lang="ts">
import { Info } from 'lucide-vue-next'
import { Input } from '@/components/ui/input'
import { useCheckoutStore } from '@/stores/bookingStore'
import { useAuthentificationStore } from '@/stores/authentificationStore'

export default {
	components: { Info, Input },
	setup() {
		const bookingStore = useCheckoutStore()
		const authStore = useAuthentificationStore()
		return { bookingStore, authStore }
	},
	mounted() {
		this.bookingStore.setPersonalInfo({
			prenom: this.authStore.user.name,
			nom: this.authStore.user.surname,
			email: this.authStore.user.email,
		})
	},
	computed: {
		form() {
			return this.bookingStore.personalInfo
		},
	},
	data() {
		return {
			indicatifs: [
				{ code: '+33', label: '🇫🇷 France (+33)' },
				{ code: '+32', label: '🇧🇪 Belgique (+32)' },
				{ code: '+41', label: '🇨🇭 Suisse (+41)' },
				{ code: '+1', label: '🇺🇸 États-Unis (+1)' },
				{ code: '+44', label: '🇬🇧 Royaume-Uni (+44)' },
				{ code: '+49', label: '🇩🇪 Allemagne (+49)' },
				{ code: '+34', label: '🇪🇸 Espagne (+34)' },
				{ code: '+39', label: '🇮🇹 Italie (+39)' },
			],
			pays: [
				'France',
				'Belgique',
				'Suisse',
				'Luxembourg',
				'Allemagne',
				'Espagne',
				'Italie',
				'Royaume-Uni',
				'États-Unis',
				'Canada',
			],
		}
	},
}
</script>

<template>
	<div class="space-y-6 rounded-xl bg-white p-6">
		<div class="flex items-start gap-3">
			<Info class="mt-1 h-7 w-7 shrink-0" />
			<h2 class="text-3xl leading-tight font-bold">Informations personnelles</h2>
		</div>

		<p class="text-sm text-gray-600">Les champs marqués d'un * sont obligatoires</p>

		<div class="space-y-4">
			<div class="space-y-1">
				<label class="text-sm font-medium">Titre*</label>
				<select
					v-model="form.titre"
					class="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] md:text-sm"
				>
					<option value="" disabled>Sélectionner un titre</option>
					<option value="M">M.</option>
					<option value="F">Mme</option>
					<option value="OTHER">Autre</option>
				</select>
			</div>

			<div class="space-y-1">
				<label class="text-sm font-medium">Prénom*</label>
				<Input v-model="form.prenom" />
			</div>

			<div class="space-y-1">
				<label class="text-sm font-medium">Nom*</label>
				<Input v-model="form.nom" />
			</div>

			<div class="space-y-1">
				<label class="text-sm font-medium">Indicatif international*</label>
				<select
					v-model="form.indicatif"
					class="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] md:text-sm"
				>
					<option value="" disabled>Sélectionner un indicatif</option>
					<option v-for="ind in indicatifs" :key="ind.code" :value="ind.code">
						{{ ind.label }}
					</option>
				</select>
			</div>

			<div class="space-y-1">
				<label class="text-sm font-medium">Numéro de téléphone*</label>
				<Input v-model="form.telephone" type="tel" />
			</div>

			<div class="space-y-1">
				<label class="text-sm font-medium">Email*</label>
				<Input v-model="form.email" type="email" />
			</div>

			<div class="space-y-1">
				<label class="text-sm font-medium">Pays de résidence*</label>
				<select
					v-model="form.pays"
					class="border-input focus-visible:border-ring focus-visible:ring-ring/50 h-9 w-full rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] md:text-sm"
				>
					<option v-for="p in pays" :key="p" :value="p">{{ p }}</option>
				</select>
			</div>

			<div class="space-y-3 border-t pt-4">
				<div class="flex flex-col items-center justify-between md:flex-row">
					<h3 class="text-base font-semibold">Adresse</h3>
					<label class="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
						<input
							type="checkbox"
							v-model="form.adressePro"
							class="accent-brand-primary h-4 w-4 rounded"
						/>
						Adresse professionnelle
					</label>
				</div>

				<div v-if="form.adressePro" class="space-y-1">
					<label class="text-sm font-medium">Société*</label>
					<Input v-model="form.societe" />
				</div>

				<div class="space-y-1">
					<label class="text-sm font-medium">Adresse*</label>
					<Input v-model="form.adresse" />
				</div>

				<div class="space-y-1">
					<label class="text-sm font-medium">Complément d'adresse</label>
					<Input v-model="form.adresseComplementaire" />
				</div>

				<div class="flex flex-col gap-3 md:flex-row">
					<div class="space-y-1 md:w-1/3">
						<label class="text-sm font-medium">Code postal*</label>
						<Input v-model="form.codePostal" />
					</div>
					<div class="space-y-1 md:w-2/3">
						<label class="text-sm font-medium">Ville*</label>
						<Input v-model="form.ville" />
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
