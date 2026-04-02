import type { Page } from '@playwright/test'

export async function loginAsClient(page: Page) {
	const user = {
		token: 'fake-token-client',
		role: 'CLIENT',
		name: 'Marie',
		surname: 'Martin',
		email: 'client@artichaut.com',
	}

	await page.context().addCookies([
		{
			name: 'artichaut_user',
			value: JSON.stringify(user),
			domain: 'localhost',
			path: '/',
		},
	])
}

export async function loginAsAdmin(page: Page) {
	const user = {
		token: 'fake-token-admin',
		role: 'ADMIN',
		name: 'Jean',
		surname: 'Dupont',
		email: 'admin@artichaut.com',
	}

	await page.context().addCookies([
		{
			name: 'artichaut_user',
			value: JSON.stringify(user),
			domain: 'localhost',
			path: '/',
		},
	])
}
