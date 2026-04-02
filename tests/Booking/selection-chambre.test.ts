import { test, expect } from '@playwright/test'
import { loginAsClient } from '../helpers/login'

const AVAILABILITY_URL = '**/bookings/availability*'

const mockAvailabilities = [
	{
		roomType: {
			idType: 1,
			typeName: 'Chambre Standard',
			priceRoom: 120,
			capacityRoom: 2,
			sizeRoom: 25,
			imageUrl: '',
			options: [],
		},
		totalRooms: 5,
		availableRooms: 3,
	},
	{
		roomType: {
			idType: 2,
			typeName: 'Suite Deluxe',
			priceRoom: 250,
			capacityRoom: 4,
			sizeRoom: 45,
			imageUrl: '',
			options: [],
		},
		totalRooms: 3,
		availableRooms: 1,
	},
	{
		roomType: {
			idType: 3,
			typeName: 'Chambre Familiale',
			priceRoom: 180,
			capacityRoom: 4,
			sizeRoom: 35,
			imageUrl: '',
			options: [],
		},
		totalRooms: 4,
		availableRooms: 0,
	},
]

const cartState = {
	beginDate: '2026-04-10',
	endDate: '2026-04-13',
	nombrePersonnes: 2,
	selectedRoomType: null,
	selectedOptions: [],
	promocode: null,
}

test.beforeEach(async ({ page }) => {
	await loginAsClient(page)

	await page.addInitScript((cart) => {
		localStorage.setItem('cart', JSON.stringify(cart))
	}, cartState)

	await page.route(AVAILABILITY_URL, (route) =>
		route.fulfill({
			status: 200,
			contentType: 'application/json',
			body: JSON.stringify(mockAvailabilities),
		}),
	)
})

test('affiche le titre de la page', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	await expect(page.locator('h1')).toHaveText('Sélectionner votre chambre')
})

test('affiche les chambres disponibles', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	await expect(page.getByText('Chambre Standard')).toBeVisible()
	await expect(page.getByText('Suite Deluxe')).toBeVisible()
	await expect(page.getByText('Chambre Familiale')).toBeVisible()
})

test('affiche les prix des chambres', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	await expect(page.getByText('120 €')).toBeVisible()
	await expect(page.getByText('250 €')).toBeVisible()
	await expect(page.getByText('180 €')).toBeVisible()
})

test('affiche les chambres triées par disponibilité décroissante', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	const cards = page.locator('h2')
	await expect(cards).toHaveCount(3)
	await expect(cards.nth(0)).toHaveText('Chambre Standard')
	await expect(cards.nth(1)).toHaveText('Suite Deluxe')
	await expect(cards.nth(2)).toHaveText('Chambre Familiale')
})

test('affiche le message dernières disponibilités pour les chambres avec peu de stock', async ({
	page,
}) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	await expect(page.getByText('Dernières disponibilités : 1 chambre')).toBeVisible()
})

test('chambre indisponible est désactivée', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	const indisponibleButton = page.getByRole('button', { name: 'Indisponible' })
	await expect(indisponibleButton).toBeVisible()
	await expect(indisponibleButton).toBeDisabled()
})

test('bouton réserver est visible pour les chambres disponibles', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	const reserverButtons = page.getByTestId('room-list').getByRole('button', { name: 'Réserver' })
	await expect(reserverButtons).toHaveCount(2)
	await expect(page.getByRole('button', { name: 'Indisponible' })).toBeVisible()
})

test('cliquer sur réserver redirige vers selection-option-chambre', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	await page.getByTestId('room-list').getByRole('button', { name: 'Réserver' }).first().click()

	await expect(page).toHaveURL(/\/booking\/selection-option-chambre/)
})

test('plus de détails affiche les équipements', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	await page.getByText('Plus de détails').first().click()

	await expect(page.getByText('Non fumeur').first()).toBeVisible()
	await expect(page.getByText('Climatisation').first()).toBeVisible()
	await expect(page.getByText('Coffre-fort').first()).toBeVisible()
})

test('affiche la toolbar de résumé avec les dates', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-chambre')

	await expect(page.getByText('10 avril')).toBeVisible()
	await expect(page.getByText('13 avril')).toBeVisible()
	await expect(page.getByText('3 nuits')).toBeVisible()
})

test('redirige vers selection-date si pas de dates', async ({ page }) => {
	await page.addInitScript(() => {
		localStorage.removeItem('cart')
	})

	await page.goto('http://localhost:5173/booking/selection-chambre')

	await expect(page).toHaveURL(/\/booking\/selection-date/)
})

test('redirige vers la page home si non authentifié', async ({ context, page }) => {
	await context.clearCookies()

	await page.goto('http://localhost:5173/booking/selection-chambre')

	await expect(page).toHaveURL('http://localhost:5173/')
})
