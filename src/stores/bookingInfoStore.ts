import { defineStore } from 'pinia'

export const bookingInfoStore = defineStore('search', {
	persist: true,
	state: () => ({
		dateDebut: null as Date | null,
		dateFin: null as Date | null,
		nombrePersonnes: 1,
	}),
	actions: {
		setDates(debut: Date | null, fin: Date | null) {
			this.dateDebut = debut
			this.dateFin = fin
		},
		setNombrePersonnes(nombre: number) {
			this.nombrePersonnes = nombre
		},
	},
	persist: true, // ajoute ça
})
