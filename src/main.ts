import './assets/main.css'

import { createApp } from 'vue'

import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { dateUtilsPlugin } from './plugins/dateUtils'
import { imageUrlPlugin } from './plugins/imageUrl'

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)
const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(dateUtilsPlugin)
app.use(imageUrlPlugin)

app.mount('#app')
