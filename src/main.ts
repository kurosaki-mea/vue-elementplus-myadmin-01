import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 引入element-plus
import ElementPlus from 'element-plus'  // 1.引入element-plus组件库
import 'element-plus/dist/index.css'    // 2.引入element-plus的样式

const app = createApp(App)

app.use(router)
app.use(ElementPlus) // 3.使用element-plus组件库

app.mount('#app')
