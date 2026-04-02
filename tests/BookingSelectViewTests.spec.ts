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
