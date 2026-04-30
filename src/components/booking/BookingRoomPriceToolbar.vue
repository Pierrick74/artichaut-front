<script lang="ts">
import { useCartStore } from '@/stores/cartStore'
import { Briefcase } from 'lucide-vue-next'

export default {
	components: { Briefcase },
	setup() {
		const store = useCartStore()
		return { store }
	},
}
</script>

<template>
	<div
		class="border-brand-primary bg-brand-secondary mx-3 flex w-full max-w-md flex-col gap-3 rounded-lg border p-2 md:mx-0 md:flex-row md:px-5"
	>
		<div class="mr-auto flex gap-6">
			<Briefcase />
			<p class="text-brand-primary font-semibold">
				<span>1 Chambre {{ store.selectedRoomType?.roomType.typeName }}</span>
				<span v-if="store.selectedOptions.length === 1"> - {{ store.selectedOptions[0].nameOption }}</span>
				<span v-if="store.selectedOptions.length >= 2"> - avec options</span>
			</p>
		</div>
		<p class="text-brand-primary ml-auto font-semibold">{{ store.getTotal }} €</p>
	</div>
</template>
