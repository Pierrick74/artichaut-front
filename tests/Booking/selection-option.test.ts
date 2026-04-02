import { test, expect } from '@playwright/test'
import { loginAsClient } from '../helpers/login'

const cartState = {
	beginDate: '2026-04-10',
	endDate: '2026-04-13',
	nombrePersonnes: 2,
	selectedRoomType: {
		roomType: {
			idType: 1,
			typeName: 'Chambre Standard',
			priceRoom: 120,
			capacityRoom: 2,
			sizeRoom: 25,
			imageUrl: '',
			options: [
				{
					id: 1,
					priceOption: 20,
					nameOption: 'wifi',
					priceMode: 'PER_NIGHT',
					description: 'c est le wifi',
					imageUrl: '/option/wifi.webp',
				},
				{
					id: 2,
					priceOption: 15,
					nameOption: 'demi-pension',
					priceMode: 'PER_PERSON_PER_NIGHT',
					description: 'c est déjeuné',
					imageUrl: '/option/demi-pension.webp',
				},
				{
					id: 3,
					priceOption: 10,
					nameOption: 'television',
					priceMode: 'PER_WEEK',
					description: 'c est la tv',
					imageUrl: '/option/television.webp',
				},
			],
		},
		totalRooms: 5,
		availableRooms: 3,
	},
	selectedOptions: [],
	promocode: null,
}

test.beforeEach(async ({ page }) => {
	await loginAsClient(page)

	await page.addInitScript((cart) => {
		localStorage.setItem('cart', JSON.stringify(cart))
	}, cartState)
})

test('affiche le titre de la page', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	await expect(page.locator('h1')).toHaveText('Sélectionner vos options')
})

test('affiche les options disponibles', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	await expect(page.getByRole('heading', { name: 'wifi' })).toBeVisible()
	await expect(page.getByRole('heading', { name: 'demi-pension' })).toBeVisible()
	await expect(page.getByRole('heading', { name: 'television' })).toBeVisible()
})

test('affiche les prix des options', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	await expect(page.getByText('20 €', { exact: true })).toBeVisible()
	await expect(page.getByText('15 €', { exact: true })).toBeVisible()
	await expect(page.getByText('10 €', { exact: true })).toBeVisible()
})

test('affiche les card en entier', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')
	await expect(page.getByText('20 €', { exact: true })).toBeVisible()
	await expect(page.getByText('c est le wifi')).toBeVisible()
	await expect(page.getByText('par nuit')).toBeVisible()
})

test('affiche les option de prix en entier', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')
	await expect(page.getByText('par semaine')).toBeVisible()
	await expect(page.getByText('par personne / nuit')).toBeVisible()
	await expect(page.getByText('par nuit')).toBeVisible()
})

test('cliquer sur sélectionner affiche le badge Sélectionné', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const wifiCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'wifi' }) })
	const badge = wifiCard.locator('span.rounded-full', { hasText: 'Sélectionné' })

	await expect(badge).toHaveClass(/opacity-0/)

	await wifiCard.getByRole('button', { name: 'sélectionner' }).click()

	await expect(badge).not.toHaveClass(/opacity-0/)
})

test('cliquer sur sélectionner change le bouton en retirer', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const wifiCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'wifi' }) })

	await wifiCard.getByRole('button', { name: 'sélectionner' }).click()

	await expect(wifiCard.getByRole('button', { name: 'retirer' })).toBeVisible()
	await expect(wifiCard.getByRole('button', { name: 'sélectionner' })).not.toBeVisible()
})

test('cliquer sur retirer masque le badge et remet le bouton sélectionner', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const wifiCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'wifi' }) })

	const badge = wifiCard.locator('span.rounded-full', { hasText: 'Sélectionné' })

	await wifiCard.getByRole('button', { name: 'sélectionner' }).click()
	await expect(badge).not.toHaveClass(/opacity-0/)

	await wifiCard.getByRole('button', { name: 'retirer' }).click()

	await expect(badge).toHaveClass(/opacity-0/)
	await expect(wifiCard.getByRole('button', { name: 'sélectionner' })).toBeVisible()
})

test('incrémenter la quantité affiche le badge Sélectionné', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const demiPensionCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'demi-pension' }) })

	const input = demiPensionCard.locator('input')
	const badge = demiPensionCard.locator('span.rounded-full', { hasText: 'Sélectionné' })

	await expect(input).toHaveValue('0')
	await expect(badge).toHaveClass(/opacity-0/)

	await demiPensionCard.locator('[data-slot="increment"]').click()

	await expect(input).toHaveValue('1')
	await expect(badge).not.toHaveClass(/opacity-0/)
})

test('décrémenter la quantité à 0 masque le badge Sélectionné', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const demiPensionCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'demi-pension' }) })

	const input = demiPensionCard.locator('input')
	const badge = demiPensionCard.locator('span.rounded-full', { hasText: 'Sélectionné' })

	await demiPensionCard.locator('[data-slot="increment"]').click()
	await expect(input).toHaveValue('1')

	await demiPensionCard.locator('[data-slot="decrement"]').click()
	await expect(input).toHaveValue('0')
	await expect(badge).toHaveClass(/opacity-0/)
})

test('sélectionner une option la sauvegarde dans le cartStore', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const wifiCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'wifi' }) })

	await wifiCard.getByRole('button', { name: 'sélectionner' }).click()

	const cart = await page.evaluate(() => JSON.parse(localStorage.getItem('cart') ?? '{}'))
	expect(cart.selectedOptions).toHaveLength(1)
	expect(cart.selectedOptions[0].id).toBe(1)
	expect(cart.selectedOptions[0].nameOption).toBe('wifi')
})

test('retirer une option la supprime du cartStore', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const wifiCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'wifi' }) })

	await wifiCard.getByRole('button', { name: 'sélectionner' }).click()
	await wifiCard.getByRole('button', { name: 'retirer' }).click()

	const cart = await page.evaluate(() => JSON.parse(localStorage.getItem('cart') ?? '{}'))
	expect(cart.selectedOptions).toHaveLength(0)
})

test('incrémenter demi-pension sauvegarde avec la bonne quantité', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const demiPensionCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'demi-pension' }) })

	await demiPensionCard.locator('[data-slot="increment"]').click()
	await demiPensionCard.locator('[data-slot="increment"]').click()

	const cart = await page.evaluate(() => JSON.parse(localStorage.getItem('cart') ?? '{}'))
	const option = cart.selectedOptions.find((o: { id: number }) => o.id === 2)
	expect(option).toBeDefined()
	expect(option.quantity).toBe(2)
})

test('décrémenter demi-pension à 0 la supprime du cartStore', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const demiPensionCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'demi-pension' }) })

	await demiPensionCard.locator('[data-slot="increment"]').click()
	await demiPensionCard.locator('[data-slot="decrement"]').click()

	const cart = await page.evaluate(() => JSON.parse(localStorage.getItem('cart') ?? '{}'))
	expect(cart.selectedOptions).toHaveLength(0)
})

test('le bouton décrément est désactivé quand la quantité est à 0', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const demiPensionCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'demi-pension' }) })

	await expect(demiPensionCard.locator('[data-slot="decrement"]')).toBeDisabled()
})

test('le bouton incrément est désactivé quand la quantité atteint le maximum', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	const demiPensionCard = page
		.locator('div.rounded-lg')
		.filter({ has: page.getByRole('heading', { name: 'demi-pension' }) })

	// nombrePersonnes = 2 dans cartState
	await demiPensionCard.locator('[data-slot="increment"]').click()
	await demiPensionCard.locator('[data-slot="increment"]').click()

	await expect(demiPensionCard.locator('input')).toHaveValue('2')
	await expect(demiPensionCard.locator('[data-slot="increment"]')).toBeDisabled()
})

test('redirige vers la page home si non authentifié', async ({ context, page }) => {
	await context.clearCookies()

	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	await expect(page).toHaveURL('http://localhost:5173/')
})

test('cliquer sur continuer redirige vers resume', async ({ page }) => {
	await page.goto('http://localhost:5173/booking/selection-option-chambre')

	await page.getByRole('button', { name: 'continuer' }).first().click()

	await expect(page).toHaveURL('http://localhost:5173/booking/resume')
})
