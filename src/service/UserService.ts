import apiClient from './ApiService'

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'EMPLOYEE' | 'CLIENT'

export interface UserResponseDto {
	idUser: number
	nameUser: string
	surnameUser: string
	emailUser: string
	userRole: UserRole
}

export interface UserRequestDto {
	nameUser: string
	surnameUser: string
	emailUser: string
	passwordUser?: string
	userRole: UserRole
}

export interface UserMeUpdateDto {
	nameUser: string
	surnameUser: string
	emailUser: string
	passwordUser?: string
}

export const UserService = {
	async getById(id: number) {
		return await apiClient.get<UserResponseDto>(`/users/${id}`)
	},
	async update(id: number, payload: UserRequestDto) {
		return await apiClient.put<UserResponseDto>(`/users/${id}`, payload)
	},
	async getMe() {
		return await apiClient.get<UserResponseDto>('/users/me')
	},
	async updateMe(payload: UserMeUpdateDto) {
		return await apiClient.put<UserResponseDto>('/users/me', payload)
	},
}
