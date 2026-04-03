import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import RoomCard from '@/components/booking/RoomCard.vue'
import type { RoomType } from '@/stores/roomsTypeStore'

const roomType: RoomType = {
	idType: 1,
	typeName: 'Suite Deluxe',
	capacityRoom: 4,
	sizeRoom: 42,
	priceRoom: 150,
	imageUrl: 'rooms/suite.jpg',
	options: [],
}

const globalConfig = {
	config: {
		globalProperties: {
			$imageUrl: (path: string) => `http://localhost/${path}`,
		} as any,
	},
}

describe('RoomCard', () => {
	it('affiche le nom du type de chambre', () => {
		const wrapper = mount(RoomCard, {
			props: { roomType },
			global: globalConfig,
		})
		expect(wrapper.text()).toContain('Suite Deluxe')
	})

	it('affiche la capacité, la surface et le nombre de lits', () => {
		const wrapper = mount(RoomCard, {
			props: { roomType },
			global: globalConfig,
		})
		expect(wrapper.text()).toContain('4')
		expect(wrapper.text()).toContain('42')
		expect(wrapper.text()).toContain('2 x Lit(s) queen-size')
	})

	it('affiche le prix', () => {
		const wrapper = mount(RoomCard, {
			props: { roomType },
			global: globalConfig,
		})
		expect(wrapper.text()).toContain('150 €')
	})
})
