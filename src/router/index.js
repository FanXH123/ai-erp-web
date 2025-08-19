import { createRouter, createWebHistory } from 'vue-router'
import ErpHome from '../views/ErpHome.vue'
import Login from '../views/Login.vue'
import BlankPage from '../views/BlankPage.vue'

const routes = [
  {
    path: '/',
    redirect: '/erp'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: '用户登录', requiresGuest: true }
  },
  {
    path: '/blank',
    name: 'BlankPage',
    component: BlankPage,
    meta: { title: '空白页面' }
  },
  {
    path: '/erp',
    name: 'ErpHome',
    component: ErpHome,
    meta: { title: 'ERP系统', requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 检查用户是否已登录
const isAuthenticated = () => {
  const token = localStorage.getItem('token')
  const user = localStorage.getItem('user')
  return !!(token && user)
}

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = to.meta.title
  }

  const authenticated = isAuthenticated()

  // 如果页面需要认证但用户未登录，跳转到登录页
  if (to.meta.requiresAuth && !authenticated) {
    next({
      name: 'Login',
      query: { redirect: to.fullPath } // 保存原始路径，登录后跳转
    })
    return
  }

  // 如果用户已登录但访问登录页，跳转到ERP主页
  if (to.meta.requiresGuest && authenticated) {
    next({ name: 'ErpHome' })
    return
  }

  next()
})

export default router
