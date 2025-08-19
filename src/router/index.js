import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import ErpHome from '../views/ErpHome.vue'
import App from '../App.vue'

const routes = [
  {
    path: '/',
    name: 'HomePage',
    component: HomePage,
    meta: { title: '项目演示平台' }
  },
  {
    path: '/table',
    name: 'TableDemo',
    component: App,
    meta: { title: 'VXE Table Demo' }
  },
  {
    path: '/erp',
    name: 'ErpHome',
    component: ErpHome,
    meta: { title: 'ERP系统' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  next()
})

export default router
