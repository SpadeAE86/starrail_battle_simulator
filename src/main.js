// import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import './assets/fonts/fonts.css'
// import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

import * as ElementPlusIcon from '@element-plus/icons-vue'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

const app = createApp(App)
// for (const [key, component] of Object.entries(ElementPlusIcon)){
//     app.component(key, component)
// }
// app.use(ElementPlus)
// app.use(ElementPlus, {
//     locale: zhCn
// })
app.mount('#app')