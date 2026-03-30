import type { App } from 'vue'

function calculateNights(checkIn: Date | string, checkOut: Date | string): number {
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const diffMs = end.getTime() - start.getTime()
  return Math.round(diffMs / (1000 * 60 * 60 * 24))
}

export const dateUtilsPlugin = {
  install(app: App) {
    app.config.globalProperties.$calculateNights = calculateNights
  },
}

export { calculateNights }
