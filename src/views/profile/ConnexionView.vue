<script setup lang="ts">
import Connexion from '@/components/ConnexionForm.vue'
import artichaut from '@/assets/photo/artichaut.jpeg'
</script>

<template>
	<main class="flex min-h-[70vh]">
		<div class="bg-brand-fond flex w-full items-center justify-center md:w-1/2">
			<Connexion />
		</div>
		<div class="hidden min-h-full w-full md:flex md:w-1/2">
			<img :src="artichaut" alt="Artichaut" class="h-full w-full object-cover" />
		</div>
	</main>
</template>
