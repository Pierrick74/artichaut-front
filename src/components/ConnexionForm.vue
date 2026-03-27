<script lang="ts">
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MailIcon, EyeIcon, EyeOffIcon } from 'lucide-vue-next'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import logoArtichaut from '@/assets/photo/logo_artichaut.png'
import router from '@/router'

export default {
	components: { InputGroupAddon, InputGroupInput, InputGroup, MailIcon, EyeIcon, EyeOffIcon, Input, Button },
	data() {
		return {
			email: '',
			password: '',
			loginFailed: false,
			logoArtichaut,
			showPassword: false,
		}
	},
	methods: {
		async handleLogin() {
			this.loginFailed = false
			try {
				const store = useAuthentificationStore()
				await store.login(this.email, this.password)
				const role = store.role
				if (role == 'CLIENT') {
					router.push('/profil')
				} else {
					router.push('/connexion')
				}
			} catch {
				this.loginFailed = true
			}
		},
		removeLogin() {
			const store = useAuthentificationStore()
			store.removeToken()
		},
	},
	computed: {
		token() {
			const store = useAuthentificationStore()
			return store.token
		},
		role() {
			const store = useAuthentificationStore()
			return store.role
		},
		emailSore() {
			const store = useAuthentificationStore()
			return store.email
		},
		name() {
			const store = useAuthentificationStore()
			return store.name
		},
		surname() {
			const store = useAuthentificationStore()
			return store.surname
		},
	},
}
</script>

<template>
	<div class="flex flex-col w-full max-w-sm px-4 gap-6">
		<img :src="logoArtichaut" alt="Artichaut" class="h-16 object-contain" />
		<h1 class="text-3xl font-bold mb-2 text-brand-primary">Se connecter</h1>
		<p class="text-brand-secondary mb-6">
			Pas de compte ?
			<a
				href="/inscription"
				class="text-brand-primary font-semibold underline hover:text-brand-hover"
				>Créer un compte</a
			>.
		</p>

		<div class="flex flex-col gap-5">
			<div class="flex flex-col gap-1">
				<label class="text-sm font-medium text-brand-primary">Adresse email</label>
				<InputGroup>
					<InputGroupInput v-model="email" type="email" placeholder="" />
					<InputGroupAddon>
						<MailIcon class="text-brand-light" />
					</InputGroupAddon>
				</InputGroup>
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-sm font-medium text-brand-primary">Mot de passe</label>
				<InputGroup>
					<InputGroupInput v-model="password" :type="showPassword ? 'text' : 'password'" />
					<InputGroupAddon>
						<button type="button" @click="showPassword = !showPassword">
							<EyeOffIcon v-if="showPassword" class="text-brand-light" />
							<EyeIcon v-else class="text-brand-light" />
						</button>
					</InputGroupAddon>
				</InputGroup>
			</div>

			<Button
				type="submit"
				class="w-full bg-brand-primary hover:bg-brand-hover text-white font-semibold py-3 rounded-md"
				@click="handleLogin"
			>
				Se connecter
			</Button>

			<p class="text-sm text-red-600 text-center">
				{{ loginFailed ? 'Identifiant ou mot de passe incorrect.' : '&nbsp;' }}
			</p>

			<a href="#" class="text-sm text-brand-secondary underline text-center"
				>Mot de passe oublié ?</a
			>
		</div>
	</div>
</template>
<img :src="logoArtichaut" alt="Artichaut" class="h-16 object-contain" />
