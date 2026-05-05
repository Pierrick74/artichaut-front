<script lang="ts">
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { EyeIcon, EyeOffIcon, MailIcon } from 'lucide-vue-next'
import FormField from '@/components/FormField.vue'
import router from '@/router'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import {
	ClientService,
	type AdressDto,
	type ClientRequestDto,
	type GenderClient,
} from '@/service/ClientService'
import { UserService, type UserMeUpdateDto } from '@/service/UserService'

function emptyAdress(): AdressDto {
	return { zipCode: '', streetName: '', cityName: '', countryName: '' }
}

function isAdressEmpty(a: AdressDto): boolean {
	return !a.zipCode && !a.streetName && !a.cityName && !a.countryName
}

export default {
	components: {
		Button,
		Input,
		InputGroup,
		InputGroupAddon,
		InputGroupInput,
		NativeSelect,
		NativeSelectOption,
		EyeIcon,
		EyeOffIcon,
		MailIcon,
		FormField,
	},
	setup() {
		const store = useAuthentificationStore()
		return { store }
	},
	data() {
		return {
			loading: true,
			saving: false,
			errorMessage: '',
			successMessage: '',
			showPassword: false,
			nameUser: '',
			surnameUser: '',
			emailUser: '',
			passwordUser: '',
			birthdayClient: '' as string,
			genderClient: '' as GenderClient | '',
			phoneNumberClient: '' as string,
			personalAdressClient: emptyAdress(),
			professionalAdressClient: emptyAdress(),
		}
	},
	async mounted() {
		await this.loadProfile()
	},
	methods: {
		async loadProfile() {
			this.loading = true
			this.errorMessage = ''
			try {
				const user = (await UserService.getMe()).data
				this.nameUser = user.nameUser ?? ''
				this.surnameUser = user.surnameUser ?? ''
				this.emailUser = user.emailUser ?? ''
				this.store.setUserInfo(this.nameUser, this.surnameUser, this.emailUser)

				if (this.store.user.idClient) {
					const client = (await ClientService.getById(this.store.user.idClient)).data
					this.birthdayClient = client.birthdayClient ?? ''
					this.genderClient = client.genderClient ?? ''
					this.phoneNumberClient =
						client.phoneNumberClient != null ? String(client.phoneNumberClient) : ''
					this.personalAdressClient = client.personalAdressClient ?? emptyAdress()
					this.professionalAdressClient = client.professionalAdressClient ?? emptyAdress()
				}
			} catch (error) {
				this.errorMessage = this.extractError(error, 'Impossible de charger votre profil.')
			} finally {
				this.loading = false
			}
		},
		async handleSave() {
			this.errorMessage = ''
			this.successMessage = ''

			const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/
			if (!nameRegex.test(this.nameUser)) {
				this.errorMessage = 'Le nom doit contenir entre 2 et 50 caractères alphabétiques.'
				return
			}
			if (!nameRegex.test(this.surnameUser)) {
				this.errorMessage = 'Le prénom doit contenir entre 2 et 50 caractères alphabétiques.'
				return
			}
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
			if (!emailRegex.test(this.emailUser)) {
				this.errorMessage = 'Veuillez entrer une adresse email valide.'
				return
			}
			if (this.passwordUser && this.passwordUser.length < 8) {
				this.errorMessage = 'Le nouveau mot de passe doit contenir au moins 8 caractères.'
				return
			}
			if (this.phoneNumberClient && !/^\d{1,10}$/.test(this.phoneNumberClient)) {
				this.errorMessage = 'Le numéro de téléphone doit contenir uniquement des chiffres (10 max).'
				return
			}
			if (!this.genderClient) {
				this.errorMessage = 'Veuillez sélectionner un genre.'
				return
			}

			this.saving = true
			try {
				const userPayload: UserMeUpdateDto = {
					nameUser: this.nameUser,
					surnameUser: this.surnameUser,
					emailUser: this.emailUser,
				}
				if (this.passwordUser) userPayload.passwordUser = this.passwordUser
				await UserService.updateMe(userPayload)
				this.store.setUserInfo(this.nameUser, this.surnameUser, this.emailUser)

				const clientPayload: ClientRequestDto = {
					idUser: this.store.user.idUser,
					birthdayClient: this.birthdayClient || null,
					genderClient: this.genderClient || null,
					phoneNumberClient: this.phoneNumberClient ? Number(this.phoneNumberClient) : null,
					personalAdressClient: isAdressEmpty(this.personalAdressClient)
						? null
						: this.personalAdressClient,
					professionalAdressClient: isAdressEmpty(this.professionalAdressClient)
						? null
						: this.professionalAdressClient,
				}

				if (this.store.user.idClient) {
					await ClientService.update(this.store.user.idClient, clientPayload)
				} else {
					const created = (await ClientService.create(clientPayload)).data
					this.store.setIdClient(created.idClient)
				}

				this.passwordUser = ''
				this.successMessage = 'Profil mis à jour.'
			} catch (error) {
				this.errorMessage = this.extractError(error, 'Une erreur est survenue, veuillez réessayer.')
			} finally {
				this.saving = false
			}
		},
		handleLogout() {
			this.store.removeToken()
			router.push('/connexion')
		},
		extractError(error: unknown, fallback: string): string {
			const e = error as { response?: { data?: { error?: string; message?: string } } }
			return e?.response?.data?.error ?? e?.response?.data?.message ?? fallback
		},
	},
}
</script>

<template>
	<main class="bg-brand-fond flex min-h-[70vh] justify-center px-4 py-10">
		<div class="flex w-full max-w-3xl flex-col gap-6">
			<div class="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
				<h1 class="text-brand-primary text-3xl font-bold">Mon profil</h1>
				<Button
					class="bg-brand-primary hover:bg-brand-hover rounded-md px-4 py-2 font-semibold text-white"
					@click="handleLogout"
				>
					Se déconnecter
				</Button>
			</div>

			<p v-if="loading" class="text-brand-secondary">Chargement…</p>

			<form v-else class="flex flex-col gap-8" @submit.prevent="handleSave">
				<section class="flex flex-col gap-5">
					<h2 class="text-brand-primary text-xl font-semibold">Identité</h2>

					<FormField label="Nom" html-for="nameUser" :required="true">
						<Input id="nameUser" v-model="nameUser" type="text" />
					</FormField>

					<FormField label="Prénom" html-for="surnameUser" :required="true">
						<Input id="surnameUser" v-model="surnameUser" type="text" />
					</FormField>

					<FormField label="Email" html-for="emailUser" :required="true">
						<InputGroup>
							<InputGroupInput id="emailUser" v-model="emailUser" type="email" />
							<InputGroupAddon>
								<MailIcon class="text-brand-light" />
							</InputGroupAddon>
						</InputGroup>
					</FormField>

					<FormField label="Nouveau mot de passe" html-for="passwordUser">
						<InputGroup>
							<InputGroupInput
								id="passwordUser"
								v-model="passwordUser"
								:type="showPassword ? 'text' : 'password'"
								placeholder="Laisser vide pour ne pas changer"
							/>
							<InputGroupAddon>
								<button type="button" @click="showPassword = !showPassword">
									<EyeOffIcon v-if="showPassword" class="text-brand-light" />
									<EyeIcon v-else class="text-brand-light" />
								</button>
							</InputGroupAddon>
						</InputGroup>
					</FormField>
				</section>

				<section class="flex flex-col gap-5">
					<h2 class="text-brand-primary text-xl font-semibold">Informations personnelles</h2>

					<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
						<FormField label="Date de naissance" html-for="birthday">
							<Input id="birthday" v-model="birthdayClient" type="date" />
						</FormField>

						<FormField label="Genre" html-for="gender" :required="true">
							<NativeSelect id="gender" v-model="genderClient" class="w-full" required>
								<NativeSelectOption value="" disabled>—</NativeSelectOption>
								<NativeSelectOption value="M">Homme</NativeSelectOption>
								<NativeSelectOption value="F">Femme</NativeSelectOption>
								<NativeSelectOption value="OTHER">Autre</NativeSelectOption>
							</NativeSelect>
						</FormField>
					</div>

					<FormField label="Numéro de téléphone" html-for="phone">
						<Input id="phone" v-model="phoneNumberClient" type="tel" inputmode="numeric" />
					</FormField>
				</section>

				<section class="flex flex-col gap-5">
					<h2 class="text-brand-primary text-xl font-semibold">Adresse personnelle</h2>
					<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
						<FormField label="Rue">
							<Input v-model="personalAdressClient.streetName" type="text" />
						</FormField>
						<FormField label="Code postal">
							<Input v-model="personalAdressClient.zipCode" type="text" />
						</FormField>
						<FormField label="Ville">
							<Input v-model="personalAdressClient.cityName" type="text" />
						</FormField>
						<FormField label="Pays">
							<Input v-model="personalAdressClient.countryName" type="text" />
						</FormField>
					</div>
				</section>

				<section class="flex flex-col gap-5">
					<h2 class="text-brand-primary text-xl font-semibold">Adresse professionnelle</h2>
					<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
						<FormField label="Rue">
							<Input v-model="professionalAdressClient.streetName" type="text" />
						</FormField>
						<FormField label="Code postal">
							<Input v-model="professionalAdressClient.zipCode" type="text" />
						</FormField>
						<FormField label="Ville">
							<Input v-model="professionalAdressClient.cityName" type="text" />
						</FormField>
						<FormField label="Pays">
							<Input v-model="professionalAdressClient.countryName" type="text" />
						</FormField>
					</div>
				</section>

				<div class="flex flex-col gap-3">
					<Button
						type="submit"
						:disabled="saving"
						class="bg-brand-primary hover:bg-brand-hover w-full rounded-md py-3 font-semibold text-white disabled:opacity-60"
					>
						{{ saving ? 'Enregistrement…' : 'Enregistrer' }}
					</Button>
					<p class="text-center text-sm text-red-600">{{ errorMessage || '&nbsp;' }}</p>
					<p class="text-center text-sm text-green-700">{{ successMessage || '&nbsp;' }}</p>
				</div>
			</form>
		</div>
	</main>
</template>
