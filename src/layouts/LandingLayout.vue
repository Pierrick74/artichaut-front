<script lang="ts">
import { defineAsyncComponent } from 'vue'

export default {
	name: 'LandingLayout',
	components: {
		Navbar: defineAsyncComponent(() => import('@/components/layout/navbar.vue')),
		Footer: defineAsyncComponent(() => import('@/components/layout/Footer.vue')),
	},
}
</script>

<template>
	<div class="bg-brand-fond flex min-h-screen flex-col">
		<Suspense>
			<template #default>
				<Navbar />
			</template>
			<template #fallback>
				<!-- Skeleton du Navbar -->
				<header class="border-brand-primary/20 w-full border-b bg-white">
					<div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
						<div class="hidden w-40 lg:block" />
						<div class="lg:hidden">
							<div class="h-6 w-6 animate-pulse rounded bg-gray-200"></div>
						</div>
						<div class="flex items-center gap-3">
							<div class="hidden h-10 w-10 rounded-full bg-gray-200 md:block"></div>
							<div class="h-6 w-40 animate-pulse rounded bg-gray-200"></div>
						</div>
						<div class="hidden w-40 justify-end lg:flex">
							<div class="bg-brand-primary/30 h-10 w-24 animate-pulse rounded"></div>
						</div>
						<div class="w-6 lg:hidden" />
					</div>
					<nav class="border-brand-primary/10 hidden border-t lg:block">
						<div class="mx-auto flex max-w-7xl justify-center gap-1 py-2">
							<div v-for="n in 6" :key="n" class="h-8 w-20 animate-pulse rounded bg-gray-200"></div>
						</div>
					</nav>
				</header>
			</template>
		</Suspense>

		<main>
			<router-view v-slot="{ Component }">
				<Suspense>
					<template #default>
						<component :is="Component" />
					</template>
					<template #fallback>
						<div class="min-h-screen animate-pulse bg-gray-100"></div>
					</template>
				</Suspense>
			</router-view>
		</main>

		<Suspense>
			<template #default>
				<Footer />
			</template>
			<template #fallback>
				<div class="h-24 w-full animate-pulse bg-gray-200"></div>
			</template>
		</Suspense>
	</div>
</template>
