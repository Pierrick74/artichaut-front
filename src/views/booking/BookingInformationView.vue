<script lang="ts">
import { Button } from '@/components/ui/button'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'
import BookingSummaryCard from '@/components/booking/BookingSummaryCard.vue'

export default {
	components: { Button, BookingSummaryCard },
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
	<div class="flex min-h-screen flex-col items-center justify-center gap-6">
		<BookingSummaryCard />
	</div>
</template>
