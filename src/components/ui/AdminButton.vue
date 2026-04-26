<script lang="ts">
export default {
	name: 'AdminButton',
	props: {
		variant: {
			type: String as () => 'solid' | 'outline',
			default: 'solid',
		},
		disabled: {
			type: Boolean,
			default: false,
		},
	},
}
</script>

<template>
	<button
		v-bind="$attrs"
		:disabled="disabled"
		:class="[
			'rounded-md px-5 py-1.5 text-sm font-semibold uppercase tracking-wide transition-colors disabled:opacity-50',
			variant === 'outline'
				? 'border border-brand-secondary text-brand-secondary hover:bg-brand-secondary hover:text-brand-primary'
				: 'bg-brand-secondary text-brand-primary hover:bg-brand-hover',
		]"
	>
		<slot />
	</button>
</template>
