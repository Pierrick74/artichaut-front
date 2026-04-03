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
		<header class="flex items-center justify-between">
			<h1 class="text-brand-primary text-2xl font-bold">Options des chambres</h1>
		</header>

		<div class="rounded-lg border border-neutral-200 bg-white p-8 text-center shadow-sm">
			<p class="text-sm text-neutral-400 italic">
				La gestion des options par chambre sera disponible ici.
			</p>
		</div>
	</div>
</template>
