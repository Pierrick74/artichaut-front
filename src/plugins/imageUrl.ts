import type { App } from 'vue'

declare module 'vue' {
	interface ComponentCustomProperties {
		$imageUrl: (path: string) => string
	}
}

const base = import.meta.env.VITE_API_BASE_URL.replace(/\/api$/, '/')

function imageUrl(path: string): string {
	return path ? `${base}${path}` : ''
}

export const imageUrlPlugin = {
	install(app: App) {
		app.config.globalProperties.$imageUrl = imageUrl
	},
}
