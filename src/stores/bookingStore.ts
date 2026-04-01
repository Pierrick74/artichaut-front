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
	}),
	actions: {
		setPersonalInfo(info: Partial<PersonalInfo>) {
			this.personalInfo = { ...this.personalInfo, ...info }
		},
		reset() {
			this.personalInfo = defaultPersonalInfo()
		},
	},
})
