<script lang="ts">
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MailIcon, EyeIcon, EyeOffIcon } from 'lucide-vue-next'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import logoArtichaut from '@/assets/photo/logo_artichaut.png'

export default {
	components: {
		InputGroupAddon,
		InputGroupInput,
		InputGroup,
		MailIcon,
		EyeIcon,
		EyeOffIcon,
		Input,
		Button,
	},
	setup() {
		const store = useAuthentificationStore()
		return { store }
	},
	data() {
		return {
			name: '',
			surname: '',
			email: '',
			password: '',
			password2: '',
			acceptedConditions: false,
			errorMessage: '',
			logoArtichaut,
			showPassword: false,
			showPassword2: false,
		}
	},
	methods: {
		async handleLogin() {
			this.errorMessage = ''
			if (!this.name || !this.surname || !this.email || !this.password || !this.password2) {
				this.errorMessage = 'Veuillez remplir tous les champs.'
				return
			}
			if (!this.acceptedConditions) {
				this.errorMessage = 'Veuillez accepter les conditions de tarification.'
				return
			}
			const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/
			if (!nameRegex.test(this.name)) {
				this.errorMessage = 'Le nom doit contenir entre 2 et 50 caractères alphabétiques.'
				return
			}
			if (!nameRegex.test(this.surname)) {
				this.errorMessage = 'Le prénom doit contenir entre 2 et 50 caractères alphabétiques.'
				return
			}
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
			if (!emailRegex.test(this.email)) {
				this.errorMessage = 'Veuillez entrer une adresse email valide.'
				return
			}
			if (this.password.length < 8) {
				this.errorMessage = 'Le mot de passe doit contenir au moins 8 caractères.'
				return
			}
			if (this.password !== this.password2) {
				this.errorMessage = 'Les mots de passe ne correspondent pas.'
				return
			}
			try {
				await this.store.create(this.name, this.surname, this.email, this.password)
				const redirect = this.$route.query.redirect as string | undefined
				if (redirect) {
					this.$router.push(redirect)
				} else if (this.store.user.role === 'CLIENT') {
					this.$router.push('/profil')
				} else {
					this.$router.push('/admin/resume')
				}
			} catch (error: any) {
				this.errorMessage =
					error.response?.data?.error ||
					error.response?.data?.message ||
					'Une erreur est survenue, veuillez réessayer.'
			}
		},
		removeLogin() {
			this.store.removeToken()
		},
	},
	computed: {},
}
</script>

<template>
	<div class="flex w-full flex-col gap-6">
		<div class="text-center">
			<img :src="logoArtichaut" alt="Artichaut" class="mx-auto mb-4 h-16 object-contain" />
			<h1 class="text-brand-primary mb-3 text-4xl font-bold">Créer votre compte</h1>
			<p class="text-brand-secondary mx-auto max-w-xl text-lg">
				Accédez à une expérience unique à l'hôtel Artichaut.
			</p>
		</div>

		<div class="flex flex-col gap-3 md:flex-row">
			<p class="text-brand-secondary text-sm">Vous êtes déjà membre ?</p>
			<router-link
				:to="{
					path: '/connexion',
					query: $route.query.redirect ? { redirect: $route.query.redirect } : {},
				}"
				class="text-brand-primary hover:text-brand-hover font-semibold underline"
				>Se connecter</router-link
			>
		</div>

		<hr class="border-gray-200" />

		<div class="flex flex-col gap-5">
			<div class="flex flex-col gap-1">
				<label for="name" class="text-brand-primary text-sm font-medium"
					>Nom<span class="text-red-600">*</span></label
				>
				<Input id="name" v-model="name" type="text" placeholder="" />
			</div>

			<div class="flex flex-col gap-1">
				<label for="surname" class="text-brand-primary text-sm font-medium"
					>Prénom<span class="text-red-600">*</span></label
				>
				<Input id="surname" v-model="surname" type="text" placeholder="" />
			</div>

			<div class="flex flex-col gap-1">
				<label for="email" class="text-brand-primary text-sm font-medium"
					>Email<span class="text-red-600">*</span></label
				>
				<InputGroup>
					<InputGroupInput id="email" v-model="email" type="email" placeholder="" />
					<InputGroupAddon>
						<MailIcon class="text-brand-light" />
					</InputGroupAddon>
				</InputGroup>
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-brand-primary text-sm font-medium"
					>Mot de passe<span class="text-red-600">*</span></label
				>
				<InputGroup>
					<InputGroupInput
						id="password"
						v-model="password"
						:type="showPassword ? 'text' : 'password'"
					/>
					<InputGroupAddon>
						<button type="button" @click="showPassword = !showPassword">
							<EyeOffIcon v-if="showPassword" class="text-brand-light" />
							<EyeIcon v-else class="text-brand-light" />
						</button>
					</InputGroupAddon>
				</InputGroup>
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-brand-primary text-sm font-medium"
					>Confirmer le mot de passe<span class="text-red-600">*</span></label
				>
				<InputGroup>
					<InputGroupInput
						id="password2"
						v-model="password2"
						:type="showPassword2 ? 'text' : 'password'"
					/>
					<InputGroupAddon>
						<button type="button" @click="showPassword2 = !showPassword2">
							<EyeOffIcon v-if="showPassword2" class="text-brand-light" />
							<EyeIcon v-else class="text-brand-light" />
						</button>
					</InputGroupAddon>
				</InputGroup>
			</div>

			<label class="flex cursor-pointer items-start gap-3">
				<input
					v-model="acceptedConditions"
					type="checkbox"
					class="border-brand-primary accent-brand-primary mt-0.5 h-4 w-4 shrink-0 cursor-pointer"
				/>
				<span class="text-brand-primary text-sm">
					J’ai lu les et je confirme les conditions de tarif, les comprendre et les accepter.<span
						class="text-red-600"
						>*</span
					>
				</span>
			</label>
			<p class="text-sm text-gray-500"><span class="text-red-600">*</span> Champs obligatoires</p>

			<p class="text-brand-primary text-sm">
				L’hôtel Artichaut traite les données recueillies pour la gestion de votre réservation. Pour
				en savoir plus sur la gestion de vos données personnelles et pour exercer vos droits,
				reportez-vous à notre politique de confidentialité.
			</p>

			<Button
				type="submit"
				class="bg-brand-primary hover:bg-brand-hover w-full rounded-md py-3 font-semibold text-white"
				@click="handleLogin"
			>
				Créer un compte
			</Button>

			<p class="text-center text-sm text-red-600">
				{{ errorMessage || '&nbsp;' }}
			</p>
		</div>
	</div>
</template>
