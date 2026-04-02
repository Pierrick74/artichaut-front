import { test, expect } from '@playwright/test'

const LOGIN_URL = '**/auth/login'

test('has connexion view', async ({ page }) => {
	await page.goto('http://localhost:5173/connexion')

	await expect(page.locator('h1')).toHaveText('Se connecter')
	await expect(page.getByRole('link', { name: 'Créer un compte' })).toBeVisible()

	await expect(page.locator('input[type="email"]')).toBeVisible()
	await expect(page.locator('label', { hasText: 'Adresse email' })).toBeVisible()

	await expect(page.locator('input[type="password"]')).toBeVisible()
	await expect(page.locator('label', { hasText: 'Mot de passe' })).toBeVisible()

	await expect(page.getByRole('button', { name: 'Se connecter' })).toBeVisible()
	await expect(page.getByRole('link', { name: 'Mot de passe oublié ?' })).toBeVisible()
})

test('has wrong password', async ({ page }) => {
	await page.route(LOGIN_URL, (route) => route.fulfill({ status: 401 }))

	await page.goto('http://localhost:5173/connexion')

	await page.locator('input[type="email"]').fill('mauvais@email.com')
	await page.locator('input[type="password"]').fill('mauvaismdp')
	await page.getByRole('button', { name: 'Se connecter' }).click()

	await expect(page.getByText('Identifiant ou mot de passe incorrect.')).toBeVisible()
})

test('has wrong user', async ({ page }) => {
	await page.route(LOGIN_URL, (route) => route.fulfill({ status: 401 }))

	await page.goto('http://localhost:5173/connexion')

	await page.locator('input[type="email"]').fill('mauvais@email.com')
	await page.getByRole('button', { name: 'Se connecter' }).click()

	await expect(page.getByText('Identifiant ou mot de passe incorrect.')).toBeVisible()
})

test('has admin user', async ({ page }) => {
	await page.route(LOGIN_URL, (route) =>
		route.fulfill({
			status: 200,
			contentType: 'application/json',
			body: JSON.stringify({
				token: 'fake-token-admin',
				role: 'ADMIN',
				name: 'Jean',
				surname: 'Dupont',
				email: 'admin@artichaut.com',
			}),
		}),
	)

	await page.goto('http://localhost:5173/connexion')

	await page.locator('input[type="email"]').fill('admin@artichaut.com')
	await page.locator('input[type="password"]').fill('admin1234')
	await page.getByRole('button', { name: 'Se connecter' }).click()

	await expect(page).toHaveURL(/\/admin\/resume/)
	await expect(page.getByText(/Bonjour dashboard Jean Dupont/)).toBeVisible()
})

test('has client user', async ({ page }) => {
	await page.route(LOGIN_URL, (route) =>
		route.fulfill({
			status: 200,
			contentType: 'application/json',
			body: JSON.stringify({
				token: 'fake-token-client',
				role: 'CLIENT',
				name: 'Marie',
				surname: 'Martin',
				email: 'client@artichaut.com',
			}),
		}),
	)

	await page.goto('http://localhost:5173/connexion')

	await page.locator('input[type="email"]').fill('client@artichaut.com')
	await page.locator('input[type="password"]').fill('client1234')
	await page.getByRole('button', { name: 'Se connecter' }).click()

	await expect(page).toHaveURL(/\/booking\/selection-date/)
})

test('has created account page', async ({ page }) => {
	await page.goto('http://localhost:5173/connexion')

	await page.getByRole('link', { name: 'Créer un compte' }).click()

	await expect(page).toHaveURL(/\/inscription/)
})
