import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

// 引入 vxe-table
import VxeTable from 'vxe-table'
import 'vxe-table/lib/style.css'

const app = createApp(App)

// 注册路由
app.use(router)

// 注册 vxe-table
app.use(VxeTable)

app.mount('#app')
