import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-date')
})

test('affiche le calendrier', async ({ page }) => {
	await expect(page.locator('.my-calendar')).toBeVisible()
})

test('affiche les compteurs de clients', async ({ page }) => {
	await expect(page.getByText('Adultes')).toBeVisible()
	await expect(page.getByText('Enfants')).toBeVisible()
	await expect(page.getByText('Bébé')).toBeVisible()
})

test('affiche le champ promocode', async ({ page }) => {
	await expect(page.getByLabel('Promocode')).toBeVisible()
})

test('affiche le bouton Rechercher', async ({ page }) => {
	await expect(page.getByRole('button', { name: 'Rechercher' })).toBeVisible()
})

test('clique sur Rechercher et redirige vers selection-chambre', async ({ page }) => {
	await page.getByRole('button', { name: 'Rechercher' }).click()
	await expect(page).toHaveURL(/selection-chambre/)
})

test('incrémente et décrémente les compteurs', async ({ page }) => {
	const adultesSection = page.locator('text=Adultes').locator('../..')
	const adultesPlus = adultesSection.getByRole('button', { name: 'Increase' })
	const adultesMoins = adultesSection.getByRole('button', { name: 'Decrease' })
	const adultesCounter = adultesSection.getByRole('spinbutton')

	await expect(adultesCounter).toHaveValue('1')

	await adultesPlus.click()
	await expect(adultesCounter).toHaveValue('2')

	await adultesMoins.click()
	await expect(adultesCounter).toHaveValue('1')
})

test('ne descend pas en dessous du minimum pour adultes', async ({ page }) => {
	const adultesSection = page.locator('text=Adultes').locator('../..')
	const adultesMoins = adultesSection.getByRole('button', { name: 'Decrease' })
	const adultesCounter = adultesSection.getByRole('spinbutton')

	await expect(adultesMoins).toBeDisabled()
	await expect(adultesCounter).toHaveValue('1')
})

test('sélectionne une plage de dates', async ({ page }) => {
	await page.getByRole('button', { name: 'Friday, April 3, 2026' }).click()
	await page.getByRole('button', { name: 'Wednesday, April 8, 2026' }).click()

	await expect(page.locator('[data-selected]')).toHaveCount(6)
	await expect(page.getByRole('button', { name: 'Friday, April 3, 2026' })).toHaveAttribute(
		'aria-pressed',
		'true',
	)
	await expect(page.getByRole('button', { name: 'Wednesday, April 8, 2026' })).toHaveAttribute(
		'aria-pressed',
		'true',
	)
})

test('sélectionne une seule date', async ({ page }) => {
	const jours = page.locator('[data-value]')

	await jours.first().click()

	await expect(page.locator('[data-selected]')).toHaveCount(1)
})

test('remplit le champ promocode', async ({ page }) => {
	const input = page.getByLabel('Promocode')

	await input.fill('PROMO2026')

	await expect(input).toHaveValue('PROMO2026')
})

test('remplit les données puis clique sur rechercher', async ({ page }) => {
	const adultesSection = page.locator('text=Adultes').locator('../..')
	const adultesPlus = adultesSection.getByRole('button', { name: 'Increase' })
	await adultesPlus.click()

	await page.getByRole('button', { name: 'Friday, April 3, 2026' }).click()
	await page.getByRole('button', { name: 'Tuesday, April 7, 2026' }).click()

	await page.getByRole('button', { name: 'Rechercher' }).click()

	await expect(page).toHaveURL(/selection-chambre/)
})

test('enregistre les bonnes données dans le store après recherche', async ({ page }) => {
	const adultesSection = page.locator('text=Adultes').locator('../..')
	await adultesSection.getByRole('button', { name: 'Increase' }).click()

	await page.getByRole('button', { name: 'Friday, April 3, 2026' }).click()
	await page.getByRole('button', { name: 'Wednesday, April 8, 2026' }).click()

	await page.getByRole('button', { name: 'Rechercher' }).click()
	await expect(page).toHaveURL(/selection-chambre/)

	const raw = await page.evaluate(() => localStorage.getItem('search')) // clé = id du store
	const data = JSON.parse(raw!)

	expect(data.nombrePersonnes).toBe(2)
	expect(data.dateDebut).toBeTruthy()
	expect(data.dateFin).toBeTruthy()
})
