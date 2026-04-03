<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'

export default {
	components: { Button },
	methods: {
		handleLogout() {
			const store = useAuthentificationStore()
			store.removeToken()
			router.push('/')
		},
	},
	computed: {
		name() {
			return useAuthentificationStore().user.name
		},
		surname() {
			return useAuthentificationStore().user.surname
		},
	},
}
</script>

<template>
	<div class="flex w-full flex-col gap-8">
		<header>
			<h1 class="text-brand-primary text-2xl font-bold">Modifier une réservation</h1>
		</header>

		<div class="rounded-lg border border-neutral-200 bg-white p-8 text-center shadow-sm">
			<p class="text-sm text-neutral-400 italic">
				Le formulaire de modification sera disponible ici.
			</p>
		</div>
	</div>
</template>
