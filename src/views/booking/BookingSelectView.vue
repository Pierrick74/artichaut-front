<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import {Calendar } from '@/components/ui/calendar'
import router from '@/router'

export default {
components: {Button,Calendar },
	methods: {
		handleLogout() {
			const store = useAuthentificationStore()
			store.removeToken()
			router.push('/')
		},
	},
	computed: {
		name() {
			return useAuthentificationStore().name
		},
		surname() {
			return useAuthentificationStore().surname
		},
	},
}
</script>

<template>
	<div class="flex flex-col items-center justify-center min-h-screen gap-6">
		<h1 class="text-3xl font-bold text-brand-primary">Bonjour Client {{ name }} {{ surname }} !</h1>
		<Calendar/>
		<Button
			class="bg-brand-primary hover:bg-brand-hover text-white font-semibold py-3 px-6 rounded-md"
			@click="handleLogout"
		>
			Se déconnecter
		</Button>
	</div>
</template>
