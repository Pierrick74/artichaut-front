import { AuthentificationService } from '@/service/AuthentificationService'
import { defineStore } from 'pinia'

export const useAuthentificationStore = defineStore('authentification', {
  //comme le data

  state: () => ({
    token: '',
    role: 'Client',
  }),
  //comme les methodes
  actions: {
    async login(email: string, password: string) {
      const response = await AuthentificationService.login(email, password)
      console.log('Login response:', response.data.token)
      const mytoken = response.data.token
      console.log('Login mytoken save:', mytoken)
      this.token = mytoken
      console.log('Login token save:', this.token)
    },
    removetoken() {
      console.log('remove ici')
      this.token = ''
      console.log('remove token', this.token)
    },
  },
  //comme du computed
  getters: {
    isAuthenticate: (state) => {
      return state.token != ''
    },
  },
})
