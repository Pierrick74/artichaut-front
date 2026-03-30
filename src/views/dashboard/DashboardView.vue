<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'

export default {
	components: { Button },
	setup() {
		const store = useAuthentificationStore()
		return {
			store,
		}
	},
	methods: {
		handleLogout() {
			this.store.removeToken()
			router.push('/connexion')
		},
	},
	computed: {
		name() {
			return this.store.user.name
		},
		surname() {
			return this.store.user.surname
		},
	},
}
</script>

<template>
	<div class="flex min-h-screen flex-col items-center justify-center gap-6">
		<h1 class="text-brand-primary text-3xl font-bold">
			Bonjour dashboard {{ name }} {{ surname }} !
		</h1>
		<Button
			class="bg-brand-primary hover:bg-brand-hover rounded-md px-6 py-3 font-semibold text-white"
			@click="handleLogout"
		>
			Se déconnecter
		</Button>
	</div>
</template>
