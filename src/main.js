import './assets/main.css'
import 'aos/dist/aos.css'
import AOS from 'aos'
import router from './router'
import { createApp } from 'vue'
import App from './App.vue'
AOS.init()

createApp(App).use(router).mount('#app')
