<script lang="ts">
import { useAuthentificationStore } from '@/stores/authentificationStore'
import router from '@/router'
import BookingSummaryCard from '@/components/booking/BookingSummaryCard.vue'
import { Button } from '@/components/ui/button'

export default {
	components: { BookingSummaryCard, Button },
	methods: {
		pushToHome() {
			router.push('/')
		},
	},
}
</script>

<template>
	<div class="flex w-full max-w-lg flex-col items-center gap-6">
		<div class="w-full">
			<BookingSummaryCard :is-validate="true" />
		</div>

		<Button
			class="hover:bg-brand-primary bg-brand-hover text-brand-primary w-full rounded-md py-3 font-semibold uppercase hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
			@click="pushToHome"
			>Retour</Button
		>
	</div>
</template>
