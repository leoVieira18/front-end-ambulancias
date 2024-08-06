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


const uppercaseDirective = {
    mounted(el) {
        const updateValue = () => {
            const sourceValue = el.value;
            const newValue = sourceValue.toUpperCase();
            if (sourceValue !== newValue) {
                el.value = newValue;
                el.dispatchEvent(new Event('input', { bubbles: true }));
            }
        };
        el.addEventListener('input', updateValue);
        updateValue();
    },
    unmounted(el) {
        el.removeEventListener('input', updateValue);
    }
};

app.directive('uppercase', uppercaseDirective)

app.use(moment)
app.use(createPinia())
app.use(router)
app.component('VueModality', VueModalityV3)
app.use(Vue3BasicAutocomplete)

app.mount('#app')
