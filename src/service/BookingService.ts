import apiClient from './ApiService'

export interface BookingOptionRequest {
	optionName: string
	optionQuantity: number
}

export interface CreateBookingRequest {
	genderClient: string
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
	beginDate: string
	endDate: string
	nombrePersonnes: number
	roomType: string
	options: BookingOptionRequest[]
	promocode: string
}

export interface BookingOptionResponse {
	id: number
	priceOption: number
	nameOption: string
	priceMode: string
	optionQuantity: number
	addedDate: string
}

export interface CreateBookingResponse {
	id: number
	clientId: number
	clientName: string
	roomId: number
	beginDate: string
	endDate: string
	personCount: number
	bookingPrice: number
	paymentStatus: string
	promocode: string
	optionBookings: BookingOptionResponse[]
}

export const BookingService = {
	async createBooking(data: CreateBookingRequest) {
		return await apiClient.post<CreateBookingResponse>('/bookings/full', data)
	},
	async getByDate(date: string) {
		return await apiClient.get<CreateBookingResponse[]>('/bookings/by-date', { params: { date } })
	},
}
