<script lang="ts">
import Navbar from '@/components/layout/navbar.vue'
import Footer from '@/components/layout/Footer.vue'

export default {
	name: 'LandingLayout',
	components: { Navbar, Footer },
}
</script>

<template>
	<div class="bg-brand-fond flex min-h-screen flex-col">
		<Navbar />
		<main>
			<router-view />
		</main>
		<Footer />
	</div>
</template>
