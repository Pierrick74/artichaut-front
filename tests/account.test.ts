import { test, expect } from '@playwright/test'

const LOGIN_URL = '**/auth/login'

test('has inscription view', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')
	await page.waitForLoadState('networkidle')

	await expect(page.locator('h1')).toHaveText('Créer votre compte')
	await expect(page.getByRole('link', { name: 'Se connecter', exact: true })).toBeVisible()

	await expect(page.locator('label', { hasText: /^Nom/ })).toBeVisible()
	await expect(page.locator('label', { hasText: /^Prénom/ })).toBeVisible()

	await expect(page.locator('input[type="email"]')).toBeVisible()
	await expect(page.locator('label', { hasText: 'Email' })).toBeVisible()

	await expect(page.locator('input[type="password"]').first()).toBeVisible()
	await expect(page.locator('label', { hasText: /^Mot de passe/ })).toBeVisible()
	await expect(page.locator('label', { hasText: /^Confirmer le mot de passe/ })).toBeVisible()

	await expect(page.locator('input[type="checkbox"]')).toBeVisible()
	await expect(
		page.locator('label', { hasText: /ai lu les et je confirme les conditions de tarif/ }),
	).toBeVisible()

	await expect(page.getByText(/hôtel Artichaut traite les données recueillies/)).toBeVisible()

	await expect(page.getByRole('button', { name: 'Créer un compte' })).toBeVisible()
})

test('has no fill', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#name').fill('hello')
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(page.getByText('Veuillez remplir tous les champs.')).toBeVisible()
})

test('has no full fill', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#name').fill('hello')
	await page.locator('#surname').fill('hello')
	await page.locator('#email').fill('hello')
	await page.locator('#password2').fill('hello')
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(page.getByText('Veuillez remplir tous les champs.')).toBeVisible()
})

test('has no accepted Conditions', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#name').fill('hello')
	await page.locator('#surname').fill('hello')
	await page.locator('#email').fill('hello')
	await page.locator('#password2').fill('hello')
	await page.locator('#password').fill('hello')
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(page.getByText('Veuillez accepter les conditions de tarification.')).toBeVisible()
})

test('has name to short', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#name').fill('h')
	await page.locator('#surname').fill('hello')
	await page.locator('#email').fill('hello')
	await page.locator('#password2').fill('hello')
	await page.locator('#password').fill('hello')
	await page.locator('input[type="checkbox"]').check()
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(
		page.getByText('Le nom doit contenir entre 2 et 50 caractères alphabétiques.'),
	).toBeVisible()
})

test('has name to many', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page
		.locator('#name')
		.fill(
			'hougsfsslfshfpshgpshfghsghsghshgsghsppishpsfhgshgpshpghspghpshgpshgphspghsphgpsfhgpfshpghshg',
		)
	await page.locator('#surname').fill('hello')
	await page.locator('#email').fill('hello')
	await page.locator('#password2').fill('hello')
	await page.locator('#password').fill('hello')
	await page.locator('input[type="checkbox"]').check()
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(
		page.getByText('Le nom doit contenir entre 2 et 50 caractères alphabétiques.'),
	).toBeVisible()
})

test('has surname to short', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#surname').fill('h')
	await page.locator('#name').fill('hello')
	await page.locator('#email').fill('hello')
	await page.locator('#password2').fill('hello')
	await page.locator('#password').fill('hello')
	await page.locator('input[type="checkbox"]').check()
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(
		page.getByText('Le prénom doit contenir entre 2 et 50 caractères alphabétiques.'),
	).toBeVisible()
})

test('has surname to many', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page
		.locator('#surname')
		.fill(
			'hougsfsslfshfpshgpshfghsghsghshgsghsppishpsfhgshgpshpghspghpshgpshgphspghsphgpsfhgpfshpghshg',
		)
	await page.locator('#name').fill('hello')
	await page.locator('#email').fill('hello')
	await page.locator('#password2').fill('hello')
	await page.locator('#password').fill('hello')
	await page.locator('input[type="checkbox"]').check()
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(
		page.getByText('Le prénom doit contenir entre 2 et 50 caractères alphabétiques.'),
	).toBeVisible()
})

test('has email not valide', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#surname').fill('hello')
	await page.locator('#name').fill('hello')
	await page.locator('#email').fill('hello')
	await page.locator('#password2').fill('hello')
	await page.locator('#password').fill('hello')
	await page.locator('input[type="checkbox"]').check()
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(page.getByText('Veuillez entrer une adresse email valide.')).toBeVisible()
})

test('has passeword to short', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#surname').fill('hello')
	await page.locator('#name').fill('hello')
	await page.locator('#email').fill('hello@gmail.com')
	await page.locator('#password2').fill('hello')
	await page.locator('#password').fill('he')
	await page.locator('input[type="checkbox"]').check()
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(page.getByText('Le mot de passe doit contenir au moins 8 caractères.')).toBeVisible()
})

test('has passeword2 is not the same', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.locator('#surname').fill('hello')
	await page.locator('#name').fill('hello')
	await page.locator('#email').fill('hello@gmail.com')
	await page.locator('#password2').fill('123456789123')
	await page.locator('#password').fill('123456789')
	await page.locator('input[type="checkbox"]').check()
	await page.getByRole('button', { name: 'Créer un compte' }).click()

	await expect(page.getByText('Les mots de passe ne correspondent pas.')).toBeVisible()
})

test('has login page', async ({ page }) => {
	await page.goto('http://localhost:5173/inscription')

	await page.getByRole('link', { name: 'Se connecter', exact: true }).click()

	await expect(page).toHaveURL(/\/connexion/)
})
