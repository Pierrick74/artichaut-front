import './assets/main.css'

import { createApp } from 'vue'

import VueCookies from 'vue3-cookies'

import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'

const pinia = createPinia()
const app = createApp(App)
app.use(pinia)
app.use(VueCookies)
app.use(router)

app.mount('#app')
