import apiClient from './ApiService'

export interface CreateCheckoutSessionRequest {
	amount: number
	description: string
	returnUrl: string
}

export interface CreateCheckoutSessionResponse {
	clientSecret: string
	sessionId: string
}

export const PaymentService = {
	async createCheckoutSession(data: CreateCheckoutSessionRequest) {
		return await apiClient.post<CreateCheckoutSessionResponse>(
			'/payment/create-checkout-session',
			data,
		)
	},
}
