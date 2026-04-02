<script lang="ts">
import CreateAccountForm from '@/components/CreateAccountForm.vue'
import artichaut from '@/assets/photo/interieur_hotel.jpeg'

export default {
	components: { CreateAccountForm },
	data() {
		return { artichaut }
	},
}
</script>

<template>
	<div class="min-h-screen w-full bg-gray-50">
		<img :src="artichaut" alt="Artichaut" class="block h-100 w-full object-cover" />
		<div class="relative z-10 -mt-40 flex justify-center pb-16 md:px-8">
			<div class="w-full max-w-3xl rounded-3xl bg-white px-4 py-10 shadow-2xl md:px-12">
				<CreateAccountForm />
			</div>
		</div>
	</div>
</template>
