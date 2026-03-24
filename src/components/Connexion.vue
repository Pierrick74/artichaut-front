<script setup, lang="ts">
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { MailIcon } from 'lucide-vue-next'
import { mapStores } from 'pinia'
import { useAuthentificationStore } from '@/stores/authentificationStore'

export default {
  components: { InputGroupAddon, InputGroupInput, InputGroup, MailIcon, Input, Button },
  data() {
    return {
      email: '',
      password: '',
    }
  },
  methods: {
    async handleLogin() {
      try {
        const store = useAuthentificationStore()
        await store.login(this.email, this.password)
      } catch (error) {
        console.error('Login failed:', error)
      }
    },
    removeLogin() {
      const store = useAuthentificationStore()
      store.removetoken()
    },
  },
  computed: {
    token() {
      const store = useAuthentificationStore()
      return store.token
    },
  },
}
</script>

<template>
  <main>
    <div class="max-w-sm m-auto mt-10">
      <p class="text-2xl my-5">Connectez vous</p>
      <div class="flex flex-col gap-3">
        <InputGroup>
          <InputGroupInput v-model="email" type="email" placeholder="Enter your email" />
          <InputGroupAddon>
            <MailIcon />
          </InputGroupAddon>
        </InputGroup>
        <Input v-model="password" type="password" placeholder="Password" />
        <Button type="submit" @click="handleLogin"> Connexion </Button>
        <Button type="submit" @click="removeLogin"> Remove </Button>
        <p class="m-auto">Pas de compte?, <span>créer un compte</span></p>
        <p class="m-auto">isAuthenticate: {{ token }}</p>
      </div>
    </div>
  </main>
</template>
