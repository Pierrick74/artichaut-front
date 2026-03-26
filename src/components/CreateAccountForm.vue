<script lang="ts">
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MailIcon } from 'lucide-vue-next'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import logoArtichaut from '@/assets/photo/logo_artichaut.png'
import router from '@/router'

export default {
	components: { InputGroupAddon, InputGroupInput, InputGroup, MailIcon, Input, Button },
	data() {
		return {
			name: '',
			surname: '',
			email: '',
			password: '',
			password2: '',
			errorMessage: '',
			logoArtichaut,
		}
	},
	methods: {
		async handleLogin() {
			this.errorMessage = ''
			if (!this.name || !this.surname || !this.email || !this.password || !this.password2) {
				this.errorMessage = 'Veuillez remplir tous les champs.'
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
				const store = useAuthentificationStore()
				await store.create(this.name, this.surname, this.email, this.password)
				const role = store.role
				if (role == 'CLIENT') {
					router.push('/profil')
				} else {
					router.push('/admin/resume')
				}
			} catch (error: any) {
				this.errorMessage =
					error.response?.data?.error ||
					error.response?.data?.message ||
					'Une erreur est survenue, veuillez réessayer.'
			}
		},
		removeLogin() {
			const store = useAuthentificationStore()
			store.removeToken()
		},
	},
	computed: {},
}
</script>

<template>
	<div class="flex flex-col w-full gap-6">
		<div class="text-center">
			<img :src="logoArtichaut" alt="Artichaut" class="h-16 object-contain mx-auto mb-4" />
			<h1 class="text-4xl font-bold text-brand-primary mb-3">Créer votre compte</h1>
			<p class="text-brand-secondary max-w-xl mx-auto text-lg">
				Accédez à une expérience unique à l'hôtel Artichaut.
			</p>
		</div>

		<p class="text-sm text-brand-secondary">
			Vous êtes déjà membre ?
			<a href="/" class="text-brand-primary font-semibold underline hover:text-brand-hover"
				>Se connecter</a
			>
		</p>

		<hr class="border-gray-200" />

		<div class="flex flex-col gap-5">
			<div class="flex flex-col gap-1">
				<label class="text-sm font-medium text-brand-primary">Nom</label>
				<Input v-model="name" type="text" placeholder="" />
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-sm font-medium text-brand-primary">Prénom</label>
				<Input v-model="surname" type="text" placeholder="" />
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-sm font-medium text-brand-primary">Email</label>
				<InputGroup>
					<InputGroupInput v-model="email" type="email" placeholder="" />
					<InputGroupAddon>
						<MailIcon class="text-brand-light" />
					</InputGroupAddon>
				</InputGroup>
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-sm font-medium text-brand-primary">Mot de passe</label>
				<Input v-model="password" type="password" />
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-sm font-medium text-brand-primary">Confirmer le mot de passe</label>
				<Input v-model="password2" type="password" />
			</div>

			<Button
				type="submit"
				class="w-full bg-brand-primary hover:bg-brand-hover text-white font-semibold py-3 rounded-md"
				@click="handleLogin"
			>
				Créer un compte
			</Button>

			<p class="text-sm text-red-600 text-center">
				{{ errorMessage || '&nbsp;' }}
			</p>
		</div>
	</div>
</template>
