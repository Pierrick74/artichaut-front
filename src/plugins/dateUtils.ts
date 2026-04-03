import type { App } from 'vue'

declare module 'vue' {
	interface ComponentCustomProperties {
		$calculateNights: (checkIn: Date | string, checkOut: Date | string) => number
		$formatDate: (dateStr: string) => string
		$toISODate: (date: Date) => string
	}
}

function calculateNights(checkIn: Date | string, checkOut: Date | string): number {
	const start = new Date(checkIn)
	const end = new Date(checkOut)
	const diffMs = end.getTime() - start.getTime()
	return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

function formatDate(dateStr: string): string {
	if (!dateStr) return ''
	const date = new Date(dateStr)
	return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

function toISODate(date: Date): string {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

export const dateUtilsPlugin = {
	install(app: App) {
		app.config.globalProperties.$calculateNights = calculateNights
		app.config.globalProperties.$formatDate = formatDate
		app.config.globalProperties.$toISODate = toISODate
	},
}

export { calculateNights, toISODate }
