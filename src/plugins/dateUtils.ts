import type { App } from 'vue'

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

export const dateUtilsPlugin = {
	install(app: App) {
		app.config.globalProperties.$calculateNights = calculateNights
		app.config.globalProperties.$formatDate = formatDate
	},
}

export { calculateNights }
