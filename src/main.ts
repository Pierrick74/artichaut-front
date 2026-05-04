import './assets/main.css'

import { createApp } from 'vue'
import { createHead } from '@unhead/vue/client'

import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { dateUtilsPlugin } from './plugins/dateUtils'
import { imageUrlPlugin } from './plugins/imageUrl'
import { priceUtilsPlugin } from './plugins/priceUtils'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
const head = createHead()
const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(head)
app.use(dateUtilsPlugin)
app.use(imageUrlPlugin)
app.use(priceUtilsPlugin)

app.mount('#app')
