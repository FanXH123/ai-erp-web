<template>
  <div id="app-router">
    <!-- 导航菜单 -->
    <nav class="top-nav" v-if="showNavigation">
      <div class="nav-container">
        <div class="nav-brand">
          <h1>项目演示</h1>
        </div>
        <div class="nav-links">
          <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
            首页
          </router-link>
          <router-link to="/table" class="nav-link" :class="{ active: $route.path === '/table' }">
            表格演示
          </router-link>
          <router-link to="/erp" class="nav-link" :class="{ active: $route.path === '/erp' }">
            ERP系统
          </router-link>
        </div>
      </div>
    </nav>

    <!-- 路由视图 -->
    <router-view />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 计算是否显示导航栏（ERP页面和首页不显示）
const showNavigation = computed(() => {
  return route.path !== '/erp' && route.path !== '/'
})
</script>

<style scoped>
#app-router {
  min-height: 100vh;
}

.top-nav {
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid #e9ecef;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.nav-brand h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
}

.nav-links {
  display: flex;
  gap: 30px;
}

.nav-link {
  text-decoration: none;
  color: #6c757d;
  font-weight: 500;
  font-size: 16px;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: #3498db;
  background-color: #f8f9fa;
}

.nav-link.active {
  color: #3498db;
  background-color: #e3f2fd;
  font-weight: 600;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav-container {
    padding: 0 15px;
    flex-direction: column;
    height: auto;
    padding-top: 15px;
    padding-bottom: 15px;
  }
  
  .nav-brand {
    margin-bottom: 15px;
  }
  
  .nav-brand h1 {
    font-size: 20px;
  }
  
  .nav-links {
    gap: 20px;
  }
  
  .nav-link {
    font-size: 14px;
    padding: 6px 12px;
  }
}
</style>
