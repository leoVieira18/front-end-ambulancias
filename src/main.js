import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import VueModalityV3 from 'vue-modality-v3'
import Vue3BasicAutocomplete from 'vue3-basic-autocomplete'
import  {VueDatePicker}  from "@vuepic/vue-datepicker";
import '@vuepic/vue-datepicker/dist/main.css';
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'
import '@/assets/css/base.css'
import '@/assets/css/theme.css'
import 'vue-modality-v3/dist/style.css'
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css'; // CSS da rota
import 'floating-vue/dist/style.css'
import FloatingVue from 'floating-vue'
import moment from 'moment/moment'
import L from 'leaflet';
const app = createApp(App)
// 
   delete L.Icon.Default.prototype._getIconUrl;

    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });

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
app.component('VueDatePicker', VueDatePicker)
app.use(Vue3BasicAutocomplete)
app.use(FloatingVue)

app.mount('#app')
