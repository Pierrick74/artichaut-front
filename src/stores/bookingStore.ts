import { defineStore } from 'pinia'

export interface PersonalInfo {
	titre: string
	prenom: string
	nom: string
	indicatif: string
	telephone: string
	email: string
	pays: string
	adressePro: boolean
	adresse: string
	adresseComplementaire: string
	codePostal: string
	ville: string
	societe: string
}

const defaultPersonalInfo = (): PersonalInfo => ({
	titre: '',
	prenom: '',
	nom: '',
	indicatif: '',
	telephone: '',
	email: '',
	pays: 'France',
	adressePro: false,
	adresse: '',
	adresseComplementaire: '',
	codePostal: '',
	ville: '',
	societe: '',
})

export const useCheckoutStore = defineStore('booking', {
	persist: true,
	state: () => ({
		personalInfo: defaultPersonalInfo(),
		bookingId: null as number | null,
	}),
	actions: {
		setPersonalInfo(info: Partial<PersonalInfo>) {
			this.personalInfo = { ...this.personalInfo, ...info }
		},
		setBookingId(id: number) {
			this.bookingId = id
		},
		reset() {
			this.personalInfo = defaultPersonalInfo()
			this.bookingId = null
		},
	},
})
