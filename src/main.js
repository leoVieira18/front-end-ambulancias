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
        // Define updateValue as a property on the element
        el.updateValue = (event) => {
            const cursorPosition = el.selectionStart; // Save cursor position
            const sourceValue = el.value;
            const newValue = sourceValue.toUpperCase();

            if (sourceValue !== newValue) {
                // Update the value
                el.value = newValue;

                // Restore cursor position
                el.selectionStart = el.selectionEnd = cursorPosition;

                // Trigger the input event
                el.dispatchEvent(new Event('input', { bubbles: true }));
            }
        };

        // Attach the event listener
        el.addEventListener('input', el.updateValue);

        // Initial update
        el.updateValue();
    },
    unmounted(el) {
        // Check if updateValue is defined and remove the event listener
        if (el.updateValue) {
            el.removeEventListener('input', el.updateValue);
            // Clean up the property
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
