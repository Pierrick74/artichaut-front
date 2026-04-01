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
				await this.store.login(this.email, this.password)
				const redirect = this.$route.query.redirect as string | undefined
				if (redirect) {
					this.$router.push(redirect)
				} else if (this.store.user.role === 'CLIENT') {
					this.$router.push('/profil')
				} else {
					this.$router.push('/admin/resume')
				}
			} catch {
				this.loginFailed = true
			}
		},
		removeLogin() {
			this.store.removeToken()
		},
	},
}
</script>

<template>
	<div class="flex w-full max-w-sm flex-col gap-6 px-4">
		<img :src="logoArtichaut" alt="Artichaut" class="h-16 object-contain" />
		<h1 class="text-brand-primary mb-2 text-3xl font-bold">Se connecter</h1>
		<p class="text-brand-secondary mb-6">
			Pas de compte ?
			<router-link
				:to="{
					path: '/inscription',
					query: $route.query.redirect ? { redirect: $route.query.redirect } : {},
				}"
				class="text-brand-primary hover:text-brand-hover font-semibold underline"
				>Créer un compte</router-link
			>.
		</p>

		<div class="flex flex-col gap-5">
			<div class="flex flex-col gap-1">
				<label class="text-brand-primary text-sm font-medium">Adresse email</label>
				<InputGroup>
					<InputGroupInput v-model="email" type="email" placeholder="" />
					<InputGroupAddon>
						<MailIcon class="text-brand-light" />
					</InputGroupAddon>
				</InputGroup>
			</div>

			<div class="flex flex-col gap-1">
				<label class="text-brand-primary text-sm font-medium">Mot de passe</label>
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
				class="bg-brand-primary hover:bg-brand-hover w-full rounded-md py-3 font-semibold text-white"
				@click="handleLogin"
			>
				Se connecter
			</Button>

			<p class="text-center text-sm text-red-600">
				{{ loginFailed ? 'Identifiant ou mot de passe incorrect.' : '&nbsp;' }}
			</p>

			<a href="#" class="text-brand-secondary text-center text-sm underline"
				>Mot de passe oublié ?</a
			>
		</div>
	</div>
</template>
