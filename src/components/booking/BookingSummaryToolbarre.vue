<script lang="ts">
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MailIcon } from 'lucide-vue-next'
import { useAuthentificationStore } from '@/stores/authentificationStore'
import logoArtichaut from '@/assets/photo/logo_artichaut.png'
import router from '@/router'
import { Calendar, Users, House } from 'lucide-vue-next'

export default {
	components: { Calendar, Users, House },
	data() {
		return {
			firstDate: '17 février',
			lastDate: '19 février',
			numberClient: false,
			numberNight: 2,
		}
	},
	methods: {},
	computed: {},
}
</script>

<template>
	<div
		class="border-brand-secondary mx-3 flex w-full max-w-md flex-col gap-3 rounded-lg border p-2 md:mx-0 md:flex-row md:px-5"
	>
		<div class="flex flex-row justify-center gap-3">
			<Calendar />
			<p class="text-brand-primary">{{ firstDate }}</p>
			<Calendar />
			<p class="text-brand-primary">{{ lastDate }}</p>
		</div>
		<div class="flex flex-row justify-center gap-3">
			<Users />
			<p class="text-brand-primary">{{ numberClient }}</p>
			<House />
			<p class="text-brand-primary">{{ numberNight }}</p>
		</div>
	</div>
</template>
