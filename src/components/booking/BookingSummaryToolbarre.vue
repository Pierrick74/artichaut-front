<script lang="ts">
import { Calendar, Users, House } from 'lucide-vue-next'

export default {
	components: { Calendar, Users, House },
	data() {
		return {
			firstDate: '17 février',
			lastDate: '19 février',
			numberClient: 0,
			numberNight: 2,
		}
	},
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
		<div class="flex flex-row place-content-around gap-3 md:flex-1 md:justify-center md:gap-12">
			<span class="flex gap-2">
				<Users />
				<p class="text-brand-primary">{{ numberClient }}</p>
			</span>
			<span class="flex gap-2">
				<House />
				<p class="text-brand-primary">{{ numberNight }}</p>
			</span>
		</div>
	</div>
</template>
