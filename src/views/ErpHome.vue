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
          <div class="user-info">
            <span>欢迎，管理员</span>
            <div class="avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M20 21V19C20 17.9 19.1 17 18 17H6C4.9 17 4 17.9 4 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
              </svg>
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
import { ref, computed, defineAsyncComponent } from 'vue'

// 异步加载组件
const OrderList = defineAsyncComponent(() => import('./Purchase/OrderList.vue'))
const OrderCreate = defineAsyncComponent(() => import('./Purchase/OrderCreate.vue'))

// 响应式数据
const isCollapsed = ref(false)
const expandedMenus = ref(['purchase', 'sales']) // 默认展开所有菜单
const openTabs = ref([]) // 打开的标签页
const activeTab = ref('') // 当前激活的标签页
const activeMenu = ref('')
const tabIdCounter = ref(0) // 标签页ID计数器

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
        activeTab.value = openTabs.value[newActiveIndex].id
      } else {
        activeTab.value = ''
      }
    }
  }
}

const switchTab = (tabId) => {
  activeTab.value = tabId
}

const getTabComponent = (tabId) => {
  const tab = openTabs.value.find(t => t.id === tabId)
  if (!tab) return null

  switch (tab.component) {
    case 'OrderList':
      return OrderList
    case 'OrderCreate':
      return OrderCreate
    default:
      return null
  }
}

// 处理子组件发送的打开标签页事件
const handleOpenTab = (tabConfig) => {
  openTab(tabConfig.title, tabConfig.component, tabConfig.pageKey)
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

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #6c757d;
  font-size: 14px;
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
