import apiClient from './ApiService'

export interface AdressDto {
	zipCode: string
	streetName: string
	cityName: string
	countryName: string
}

export type GenderClient = 'M' | 'F' | 'OTHER'

export interface ClientResponseDto {
	idClient: number
	idUser: number
	birthdayClient: string | null
	personalAdressClient: AdressDto | null
	professionalAdressClient: AdressDto | null
	phoneNumberClient: number | null
	reviewTitleClient: string | null
	reviewTextClient: string | null
	reviewNoteClient: number | null
	nbBookingClient: number | null
	gdprConsentDateClient: string | null
	dataRetentionLimitClient: string | null
	reviewCreatedAtClient: string | null
	reviewIsPublishedClient: boolean | null
	genderClient: GenderClient | null
	anonymizedClient: boolean | null
}

export interface ClientRequestDto {
	idUser: number
	birthdayClient?: string | null
	personalAdressClient?: AdressDto | null
	professionalAdressClient?: AdressDto | null
	phoneNumberClient?: number | null
	reviewTitleClient?: string | null
	reviewTextClient?: string | null
	reviewNoteClient?: number | null
	nbBookingClient?: number | null
	gdprConsentDateClient?: string | null
	dataRetentionLimitClient?: string | null
	reviewCreatedAtClient?: string | null
	reviewIsPublishedClient?: boolean | null
	genderClient?: GenderClient | null
	anonymizedClient?: boolean | null
}

export const ClientService = {
	async getById(id: number) {
		return await apiClient.get<ClientResponseDto>(`/clients/${id}`)
	},
	async create(payload: ClientRequestDto) {
		return await apiClient.post<ClientResponseDto>('/clients', payload)
	},
	async update(id: number, payload: ClientRequestDto) {
		return await apiClient.put<ClientResponseDto>(`/clients/${id}`, payload)
	},
}
