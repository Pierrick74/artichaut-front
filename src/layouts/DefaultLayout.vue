<script lang="ts">
import Navbar from '@/components/layout/navbar.vue'
import Footer from '@/components/layout/Footer.vue'

export default {
	name: 'DefaultLayout',
	components: { Navbar, Footer },
}
</script>

<template>
	<div class="bg-brand-fond flex min-h-screen flex-col items-center">
		<Navbar />
		<main class="flex w-full max-w-5xl flex-col items-center gap-6 p-6">
			<router-view />
		</main>
		<Footer />
	</div>
</template>
