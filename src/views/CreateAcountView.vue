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
	<div class="w-full min-h-screen bg-gray-50">
		<img :src="artichaut" alt="Artichaut" class="block w-full h-100 object-cover" />
		<div class="relative z-10 -mt-40 flex justify-center md:px-8 pb-16">
			<div class="w-full max-w-3xl bg-white rounded-3xl shadow-2xl px-12 py-10">
				<CreateAccountForm />
			</div>
		</div>
	</div>
</template>
