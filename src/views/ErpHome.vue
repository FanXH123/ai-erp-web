<template>
  <div class="erp-layout">
    <!-- 左侧菜单 -->
    <div class="sidebar" :class="{ collapsed: isCollapsed }">
      <!-- 菜单头部 -->
      <div class="sidebar-header">
        <div class="logo" v-if="!isCollapsed">
          <h2>ERP系统</h2>
        </div>
        <div class="logo-mini" v-else>
          <span>ERP</span>
        </div>
        <button class="collapse-btn" @click="toggleSidebar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <!-- 菜单内容 -->
      <div class="sidebar-content">
        <nav class="menu">
          <!-- 采购菜单 -->
          <div class="menu-item">
            <div class="menu-title" @click="toggleMenu('purchase')" :class="{ active: activeMenu === 'purchase' }">
              <div class="menu-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 3H5L5.4 5M7 13H17L21 5H5.4M7 13L5.4 5M7 13L4.7 15.3C4.3 15.7 4.6 16.5 5.1 16.5H17M17 13V17C17 18.1 16.1 19 15 19H9C7.9 19 7 18.1 7 17V13M9 21C9.6 21 10 20.6 10 20S9.6 19 9 19 8 19.4 8 20 8.4 21 9 21ZM20 21C20.6 21 21 20.6 21 20S20.6 19 20 19 19 19.4 19 20 19.4 21 20 21Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <span v-if="!isCollapsed" class="menu-text">采购</span>
              <div v-if="!isCollapsed" class="menu-arrow" :class="{ expanded: expandedMenus.includes('purchase') }">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
            <div v-if="!isCollapsed" class="submenu" :class="{ expanded: expandedMenus.includes('purchase') }">
              <div class="submenu-item" @click="navigateTo('purchase-order')" :class="{ active: currentPage === 'purchase-order' }">
                <span>采购订单</span>
              </div>
              <div class="submenu-item" @click="navigateTo('purchase-receipt')" :class="{ active: currentPage === 'purchase-receipt' }">
                <span>采购入库单</span>
              </div>
            </div>
          </div>

          <!-- 销售菜单 -->
          <div class="menu-item">
            <div class="menu-title" @click="toggleMenu('sales')" :class="{ active: activeMenu === 'sales' }">
              <div class="menu-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <span v-if="!isCollapsed" class="menu-text">销售</span>
              <div v-if="!isCollapsed" class="menu-arrow" :class="{ expanded: expandedMenus.includes('sales') }">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
            <div v-if="!isCollapsed" class="submenu" :class="{ expanded: expandedMenus.includes('sales') }">
              <div class="submenu-item" @click="navigateTo('sales-order')" :class="{ active: currentPage === 'sales-order' }">
                <span>销售订单</span>
              </div>
              <div class="submenu-item" @click="navigateTo('sales-processing')" :class="{ active: currentPage === 'sales-processing' }">
                <span>销售加工单</span>
              </div>
              <div class="submenu-item" @click="navigateTo('sales-delivery')" :class="{ active: currentPage === 'sales-delivery' }">
                <span>销售发货单</span>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content" :class="{ expanded: isCollapsed }">
      <!-- 顶部导航栏 -->
      <header class="header">
        <div class="header-left">
          <h1>{{ pageTitle }}</h1>
        </div>
        <div class="header-right">
          <div class="user-dropdown" @click="toggleUserDropdown" v-click-outside="closeUserDropdown">
            <div class="user-info">
              <span>欢迎，{{ currentUser.name || '管理员' }}</span>
              <div class="avatar">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20 21V19C20 17.9 19.1 17 18 17H6C4.9 17 4 17.9 4 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <div class="dropdown-arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>

            <!-- 用户下拉菜单 -->
            <div class="user-dropdown-menu" :class="{ show: showUserDropdown }">
              <div class="dropdown-header">
                <div class="user-avatar">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M20 21V19C20 17.9 19.1 17 18 17H6C4.9 17 4 17.9 4 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <div class="user-details">
                  <div class="user-name">{{ currentUser.name || '管理员' }}</div>
                  <div class="user-tenant">{{ currentUser.tenant || '默认租户' }}</div>
                </div>
              </div>

              <div class="dropdown-divider"></div>

              <div class="dropdown-item" @click="handleProfile">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M20 21V19C20 17.9 19.1 17 18 17H6C4.9 17 4 17.9 4 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
                </svg>
                个人资料
              </div>

              <div class="dropdown-item" @click="handleSettings">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                  <path d="M19.4 15C19.2 15.3 19.1 15.6 19.1 16C19.1 16.4 19.2 16.7 19.4 17L20.5 17.9C20.6 18 20.6 18.2 20.5 18.3L19.5 20.1C19.4 20.2 19.2 20.3 19 20.2L17.6 19.7C17.2 20 16.8 20.2 16.4 20.4L16.1 21.9C16.1 22.1 15.9 22.2 15.7 22.2H13.7C13.5 22.2 13.3 22.1 13.3 21.9L13 20.4C12.6 20.2 12.2 20 11.8 19.7L10.4 20.2C10.2 20.3 10 20.2 9.9 20.1L8.9 18.3C8.8 18.2 8.8 18 8.9 17.9L10 17C9.8 16.7 9.7 16.4 9.7 16C9.7 15.6 9.8 15.3 10 15L8.9 14.1C8.8 14 8.8 13.8 8.9 13.7L9.9 11.9C10 11.8 10.2 11.7 10.4 11.8L11.8 12.3C12.2 12 12.6 11.8 13 11.6L13.3 10.1C13.3 9.9 13.5 9.8 13.7 9.8H15.7C15.9 9.8 16.1 9.9 16.1 10.1L16.4 11.6C16.8 11.8 17.2 12 17.6 12.3L19 11.8C19.2 11.7 19.4 11.8 19.5 11.9L20.5 13.7C20.6 13.8 20.6 14 20.5 14.1L19.4 15Z" stroke="currentColor" stroke-width="2"/>
                </svg>
                系统设置
              </div>

              <div class="dropdown-divider"></div>

              <div class="dropdown-item logout" @click="handleLogout">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <polyline points="16,17 21,12 16,7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                退出登录
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- 页面内容 -->
      <main class="page-content">
        <div class="content-wrapper">
          <!-- 标签页导航 -->
          <div v-if="openTabs.length > 0" class="tabs-container">
            <div class="tabs-nav">
              <div
                v-for="tab in openTabs"
                :key="tab.id"
                class="tab-item"
                :class="{ active: activeTab === tab.id }"
                @click="switchTab(tab.id)"
              >
                <span class="tab-title">{{ tab.title }}</span>
                <button class="tab-close" @click.stop="closeTab(tab.id)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- 标签页内容 -->
            <div class="tab-content">
              <component
                :is="getTabComponent(activeTab)"
                :key="activeTab"
                @open-tab="handleOpenTab"
              />
            </div>
          </div>

          <!-- 默认欢迎页面 -->
          <div v-else class="dashboard">
            <h2>欢迎使用ERP系统</h2>
            <p>请从左侧菜单选择功能模块</p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineAsyncComponent, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// 路由
const router = useRouter()

// 异步加载组件
const OrderList = defineAsyncComponent(() => import('./Purchase/OrderList.vue'))
const OrderCreate = defineAsyncComponent(() => import('./Purchase/OrderCreate.vue'))
const SalesOrderTab = defineAsyncComponent(() => import('./Sales/OrderList.vue'))
const SalesOrderCreate = defineAsyncComponent(() => import('./Sales/OrderCreate.vue'))

// 响应式数据
const isCollapsed = ref(false)
const expandedMenus = ref(['purchase', 'sales']) // 默认展开所有菜单
const openTabs = ref([]) // 打开的标签页
const activeTab = ref('') // 当前激活的标签页
const activeMenu = ref('')
const currentPage = ref('') // 当前页面标识
const tabIdCounter = ref(0) // 标签页ID计数器
const showUserDropdown = ref(false) // 用户下拉菜单显示状态
const currentUser = ref({}) // 当前用户信息

// 计算属性
const pageTitle = computed(() => {
  if (openTabs.value.length > 0) {
    const activeTabData = openTabs.value.find(tab => tab.id === activeTab.value)
    return activeTabData ? activeTabData.title : 'ERP系统'
  }
  return 'ERP系统'
})

// 方法
const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
  if (isCollapsed.value) {
    expandedMenus.value = []
  } else {
    expandedMenus.value = ['purchase', 'sales']
  }
}

const toggleMenu = (menuName) => {
  if (isCollapsed.value) return

  activeMenu.value = menuName
  const index = expandedMenus.value.indexOf(menuName)
  if (index > -1) {
    expandedMenus.value.splice(index, 1)
  } else {
    expandedMenus.value.push(menuName)
  }
}

const navigateTo = (page) => {
  const tabConfigs = {
    'purchase-order': { title: '采购订单', component: 'OrderList' },
    'purchase-receipt': { title: '采购入库单', component: 'PurchaseReceiptTab' },
    'sales-order': { title: '销售订单', component: 'SalesOrderTab' },
    'sales-processing': { title: '销售加工单', component: 'SalesProcessingTab' },
    'sales-delivery': { title: '销售发货单', component: 'SalesDeliveryTab' }
  }

  const config = tabConfigs[page]
  if (config) {
    openTab(config.title, config.component, page)
  }
}

const openTab = (title, component, pageKey) => {
  // 检查是否已经打开了相同的标签页
  const existingTab = openTabs.value.find(tab => tab.pageKey === pageKey)
  if (existingTab) {
    activeTab.value = existingTab.id
    currentPage.value = pageKey
    return
  }

  // 创建新标签页
  const newTab = {
    id: `tab-${++tabIdCounter.value}`,
    title,
    component,
    pageKey
  }

  openTabs.value.push(newTab)
  activeTab.value = newTab.id
  currentPage.value = pageKey
}

const closeTab = (tabId) => {
  const index = openTabs.value.findIndex(tab => tab.id === tabId)
  if (index > -1) {
    openTabs.value.splice(index, 1)

    // 如果关闭的是当前激活的标签页，切换到其他标签页
    if (activeTab.value === tabId) {
      if (openTabs.value.length > 0) {
        // 优先选择右边的标签页，如果没有则选择左边的
        const newActiveIndex = index < openTabs.value.length ? index : index - 1
        const newActiveTab = openTabs.value[newActiveIndex]
        activeTab.value = newActiveTab.id
        currentPage.value = newActiveTab.pageKey
      } else {
        activeTab.value = ''
        currentPage.value = ''
      }
    }
  }
}

const switchTab = (tabId) => {
  activeTab.value = tabId
  const tab = openTabs.value.find(t => t.id === tabId)
  if (tab) {
    currentPage.value = tab.pageKey
  }
}

const getTabComponent = (tabId) => {
  const tab = openTabs.value.find(t => t.id === tabId)
  if (!tab) return null

  switch (tab.component) {
    case 'OrderList':
      return OrderList
    case 'OrderCreate':
      return OrderCreate
    case 'SalesOrderTab':
      return SalesOrderTab
    case 'SalesOrderCreate':
      return SalesOrderCreate
    default:
      return null
  }
}

// 处理子组件发送的打开标签页事件
const handleOpenTab = (tabConfig) => {
  openTab(tabConfig.title, tabConfig.component, tabConfig.pageKey)
}

// 用户相关方法
const toggleUserDropdown = () => {
  showUserDropdown.value = !showUserDropdown.value
}

const closeUserDropdown = () => {
  showUserDropdown.value = false
}

const handleProfile = () => {
  closeUserDropdown()
  // TODO: 打开个人资料页面
  console.log('打开个人资料')
}

const handleSettings = () => {
  closeUserDropdown()
  // TODO: 打开系统设置页面
  console.log('打开系统设置')
}

const handleLogout = () => {
  closeUserDropdown()

  if (confirm('确定要退出登录吗？')) {
    // 清除本地存储的用户信息
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    // 跳转到登录页
    router.push('/login')
  }
}

// 加载用户信息
const loadUserInfo = () => {
  try {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      currentUser.value = JSON.parse(userStr)
    }
  } catch (error) {
    console.error('Failed to load user info:', error)
  }
}

// 生命周期
onMounted(() => {
  loadUserInfo()
})

// 点击外部关闭下拉菜单的指令
const vClickOutside = {
  mounted(el, binding) {
    el.clickOutsideEvent = function(event) {
      if (!(el === event.target || el.contains(event.target))) {
        binding.value()
      }
    }
    document.addEventListener('click', el.clickOutsideEvent)
  },
  unmounted(el) {
    document.removeEventListener('click', el.clickOutsideEvent)
  }
}
</script>

<style scoped>
.erp-layout {
  display: flex;
  height: 100vh;
  background-color: #f5f5f5;
  overflow: hidden; /* 防止整体页面滚动 */
}

/* 侧边栏样式 */
.sidebar {
  width: 260px;
  min-width: 260px; /* 防止被挤压 */
  background-color: #2c3e50;
  color: white;
  transition: width 0.3s ease, min-width 0.3s ease;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  flex-shrink: 0; /* 防止收缩 */
}

.sidebar.collapsed {
  width: 70px;
  min-width: 70px;
}

.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid #34495e;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 70px;
}

.logo h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #ecf0f1;
}

.logo-mini {
  font-size: 16px;
  font-weight: bold;
  color: #ecf0f1;
}

.collapse-btn {
  background: none;
  border: none;
  color: #bdc3c7;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.collapse-btn:hover {
  background-color: #34495e;
  color: #ecf0f1;
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px 0;
}

/* 菜单样式 */
.menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.menu-item {
  margin-bottom: 8px;
}

.menu-title {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 0 25px 25px 0;
  margin-right: 20px;
}

.menu-title:hover {
  background-color: #34495e;
}

.menu-title.active {
  background-color: #3498db;
  color: white;
}

.menu-icon {
  display: flex;
  align-items: center;
  margin-right: 12px;
  min-width: 20px;
}

.menu-text {
  flex: 1;
  font-size: 14px;
  font-weight: 500;
}

.menu-arrow {
  transition: transform 0.2s ease;
}

.menu-arrow.expanded {
  transform: rotate(180deg);
}

/* 子菜单样式 */
.submenu {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
  background-color: #34495e;
  margin-right: 20px;
  border-radius: 0 15px 15px 0;
}

.submenu.expanded {
  max-height: 200px;
}

.submenu-item {
  padding: 10px 20px 10px 52px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 13px;
  color: #bdc3c7;
}

.submenu-item:hover {
  background-color: #3498db;
  color: white;
}

.submenu-item.active {
  background-color: #2980b9;
  color: white;
  font-weight: 500;
}

/* 主内容区域 */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  transition: margin-left 0.3s ease;
  min-width: 0; /* 允许内容收缩 */
  overflow: hidden; /* 防止内容溢出 */
}

.main-content.expanded {
  margin-left: 0;
}

/* 头部样式 */
.header {
  background-color: white;
  padding: 0 30px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid #e9ecef;
}

.header-left h1 {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: #2c3e50;
}

.header-right {
  display: flex;
  align-items: center;
}

/* 用户下拉菜单 */
.user-dropdown {
  position: relative;
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #6c757d;
  font-size: 14px;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.user-info:hover {
  background-color: #f8f9fa;
}

.avatar {
  width: 36px;
  height: 36px;
  background-color: #e9ecef;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c757d;
}

.dropdown-arrow {
  transition: transform 0.2s ease;
}

.user-dropdown.show .dropdown-arrow {
  transform: rotate(180deg);
}

/* 用户下拉菜单内容 */
.user-dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  width: 280px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
  border: 1px solid #e9ecef;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
  z-index: 1000;
  margin-top: 8px;
}

.user-dropdown-menu.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-header {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 12px 12px 0 0;
}

.user-avatar {
  width: 48px;
  height: 48px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.user-tenant {
  font-size: 12px;
  opacity: 0.8;
}

.dropdown-divider {
  height: 1px;
  background-color: #e9ecef;
  margin: 8px 0;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: #495057;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
  color: #007bff;
}

.dropdown-item.logout {
  color: #dc3545;
}

.dropdown-item.logout:hover {
  background-color: #f8d7da;
  color: #721c24;
}

/* 页面内容样式 */
.page-content {
  flex: 1;
  padding: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.content-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 标签页样式 */
.tabs-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.tabs-nav {
  display: flex;
  background-color: #f8f9fa;
  border-bottom: 1px solid #dee2e6;
  padding: 0 20px;
  overflow-x: auto;
}

.tab-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background-color: #e9ecef;
  border: 1px solid #dee2e6;
  border-bottom: none;
  border-radius: 8px 8px 0 0;
  margin-right: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
  min-width: 120px;
  margin-top: 8px;
}

.tab-item:hover {
  background-color: #f8f9fa;
}

.tab-item.active {
  background-color: white;
  border-bottom: 1px solid white;
  margin-bottom: -1px;
  box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.1);
}

.tab-title {
  font-size: 14px;
  font-weight: 500;
  color: #495057;
  margin-right: 8px;
}

.tab-close {
  background: none;
  border: none;
  color: #6c757d;
  cursor: pointer;
  padding: 2px;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.tab-close:hover {
  background-color: #e9ecef;
  color: #dc3545;
}

.tab-content {
  flex: 1;
  background-color: white;
  overflow: hidden;
}

.dashboard {
  text-align: center;
  padding: 60px 20px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin: 30px;
}

.dashboard h2 {
  color: #2c3e50;
  margin-bottom: 16px;
  font-size: 28px;
}

.dashboard p {
  color: #6c757d;
  font-size: 16px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .sidebar {
    width: 70px;
  }

  .sidebar.collapsed {
    width: 0;
    overflow: hidden;
  }

  .header {
    padding: 0 20px;
  }

  .header-left h1 {
    font-size: 20px;
  }

  .page-content {
    padding: 20px;
  }
}

/* 滚动条样式 */
.sidebar-content::-webkit-scrollbar {
  width: 6px;
}

.sidebar-content::-webkit-scrollbar-track {
  background: #2c3e50;
}

.sidebar-content::-webkit-scrollbar-thumb {
  background: #34495e;
  border-radius: 3px;
}

.sidebar-content::-webkit-scrollbar-thumb:hover {
  background: #4a6741;
}
</style>
