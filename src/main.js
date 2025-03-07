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
import 'vue-modality-v3/dist/style.css'
import moment from 'moment/moment'
const app = createApp(App)

// Diretiva para uppercase
const uppercaseDirective = {
    mounted(el) {
        el.updateValue = (event) => {
            const cursorPosition = el.selectionStart;
            const sourceValue = el.value;
            const newValue = sourceValue.toUpperCase();

            if (sourceValue !== newValue) {
                el.value = newValue;

                el.selectionStart = el.selectionEnd = cursorPosition;

                el.dispatchEvent(new Event('input', { bubbles: true }));
            }
        };

        el.addEventListener('input', el.updateValue);

        el.updateValue();
    },
    unmounted(el) {
        if (el.updateValue) {
            el.removeEventListener('input', el.updateValue);
            delete el.updateValue;
        }
    }
};

app.directive('uppercase', uppercaseDirective)

app.use(moment)
app.use(createPinia())
app.use(router)
app.component('VueModality', VueModalityV3)
app.use(Vue3BasicAutocomplete)

app.mount('#app')
