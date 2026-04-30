import type { App } from 'vue'
import type { OptionType } from '@/stores/roomsTypeStore'

declare module 'vue' {
	interface ComponentCustomProperties {
		$calculateOptionTotal: (option: OptionType, nights: number) => number
	}
}

export function calculateOptionTotal(option: OptionType, nights: number): number {
	switch (option.priceMode) {
		case 'PER_NIGHT':
			return option.priceOption * option.quantity * nights
		case 'PER_PERSON_PER_NIGHT':
			return option.priceOption * option.quantity * nights
		case 'PER_WEEK':
			return option.priceOption * option.quantity * Math.ceil(nights / 7)
		default:
			return option.priceOption * option.quantity
	}
}

export const priceUtilsPlugin = {
	install(app: App) {
		app.config.globalProperties.$calculateOptionTotal = calculateOptionTotal
	},
}
