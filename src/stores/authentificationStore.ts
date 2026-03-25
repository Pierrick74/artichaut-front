import { AuthentificationService } from '@/service/AuthentificationService'
import { defineStore } from 'pinia'

export const useAuthentificationStore = defineStore('authentification', {
  //comme le data

  state: () => ({
    token: '',
    role: 'Client',
    name: '',
    surname: '',
    email: '',
  }),
  //comme les methodes
  actions: {
    async login(email: string, password: string) {
      const response = await AuthentificationService.login(email, password)
      this.token = response.data.token
      this.role = response.data.role
      this.name = response.data.nameUser
      this.surname = response.data.surnameUser
    },
    removeToken() {
      this.token = ''
      this.role = 'Client'
      this.name = ''
      this.surname = ''
      this.email = ''
    },
  },
  //comme du computed
  getters: {
    isAuthenticate: (state) => {
      return state.token != ''
    },
  },
})
