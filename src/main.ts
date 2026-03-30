import './assets/main.css'

import { createApp } from 'vue'

import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { dateUtilsPlugin } from './plugins/dateUtils'

const pinia = createPinia()
const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(dateUtilsPlugin)

app.mount('#app')
