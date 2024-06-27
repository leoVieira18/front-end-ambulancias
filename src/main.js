import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import VueModalityV3 from 'vue-modality-v3'
import Vue3BasicAutocomplete from 'vue3-basic-autocomplete'

import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@/assets/css/base.css'
import moment from 'moment/moment'
const app = createApp(App)

app.use(moment)
app.use(createPinia())
app.use(router)
app.component('VueModality', VueModalityV3)
app.use(Vue3BasicAutocomplete)

app.mount('#app')
