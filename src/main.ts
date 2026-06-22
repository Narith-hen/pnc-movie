import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './index.css'
import BaseRadio from '@/components/base/BaseRadio.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseCheckbox from '@/components/base/BaseCheckbox.vue'
const app = createApp(App)

app.use(router)
app.component('BaseInput', BaseInput)
app.component('BaseRadio', BaseRadio)
app.component('BaseCheckbox', BaseCheckbox)

app.mount('#app')
