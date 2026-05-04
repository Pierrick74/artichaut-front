<script lang="ts">
import { Phone, AtSign } from 'lucide-vue-next'
import logo from '@/assets/photo/logo_artichaut.webp'

export default {
	components: { Phone, AtSign },
	data() {
		return { logo }
	},
}
</script>

<template>
	<div class="border-brand-primary/20 flex w-full flex-col items-center border-t bg-white pb-10">
		<div class="grid w-full grid-cols-1 gap-6 px-10 py-5 md:grid-cols-3 lg:grid-cols-4">
			<span class="hidden md:col-span-1 md:block lg:col-span-1"></span>
			<span class="flex flex-col items-center justify-center">
				<img
					:src="logo"
					alt="logo"
					width="140"
					height="140"
					class="aspect-auto h-35 w-35 object-cover opacity-15"
					:style="{ transform: `rotate(-30deg)` }"
				/>
			</span>
			<div class="flex flex-col justify-start gap-0">
				<p class="text-brand-primary mb-2 text-xl uppercase">Hotel Artichaut</p>
				<span>
					<p class="text-brand-primary">Esplanade Augustin</p>
					<p class="text-brand-primary">1 Rue Eugène Aussedat</p>
					<p class="text-brand-primary">74960 Annecy, France</p>
				</span>
				<span class="flex gap-2">
					<Phone :size="18" />
					<a class="text-brand-primary" href="tel:+33450571214">+33 (0)4 50 57 12 14</a>
				</span>
				<span class="flex gap-2">
					<AtSign :size="18" />
					<a class="text-brand-primary" href="mailto:hotel@artichaut.com">hotel@artichaut.com</a>
				</span>
			</div>
			<div class="flex flex-col gap-4">
				<p class="text-brand-primary text-lg uppercase">Retrouvez-nous sur:</p>
				<div class="flex gap-4">
					<router-link :to="{ name: 'build' }" aria-label="Twitter">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							class="text-brand-primary h-6 w-6 fill-current"
						>
							<path
								d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z"
							/>
						</svg>
					</router-link>
					<router-link :to="{ name: 'build' }" aria-label="LinkedIn">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							class="text-brand-primary h-6 w-6 fill-current"
						>
							<path
								d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z"
							/>
						</svg>
					</router-link>
					<router-link :to="{ name: 'build' }" aria-label="YouTube">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							class="text-brand-primary h-6 w-6 fill-current"
						>
							<path
								d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z"
							/>
						</svg>
					</router-link>
					<router-link :to="{ name: 'build' }" aria-label="Facebook">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 24 24"
							class="text-brand-primary h-6 w-6 fill-current"
						>
							<path
								d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z"
							/>
						</svg>
					</router-link>
				</div>
			</div>
			<div class="flex flex-col gap-4 md:col-span-4 lg:col-span-4">
				<div class="flex flex-col justify-center gap-2 md:flex-row md:gap-8">
					<router-link :to="{ name: 'build' }" class="text-brand-primary"
						>Accès & contact</router-link
					>
					<router-link :to="{ name: 'build' }" class="text-brand-primary"
						>Mobilité réduite</router-link
					>
					<router-link :to="{ name: 'build' }" class="text-brand-primary">Presse</router-link>
					<router-link :to="{ name: 'build' }" class="text-brand-primary">Recrutement</router-link>
					<router-link :to="{ name: 'build' }" class="text-brand-primary"
						>Gallerie Photos</router-link
					>
				</div>
			</div>
		</div>
	</div>
</template>
