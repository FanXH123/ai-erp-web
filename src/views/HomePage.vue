<template>
  <div class="home-page">
    <div class="container">
      <header class="hero-section">
        <h1 class="hero-title">项目演示平台</h1>
        <p class="hero-subtitle">基于 Vue 3 + VXE Table 的功能演示</p>
      </header>

      <main class="demo-grid">
        <!-- 表格演示卡片 -->
        <div class="demo-card">
          <div class="card-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path d="M3 6H21M3 12H21M3 18H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" stroke-width="2" fill="none"/>
            </svg>
          </div>
          <h2 class="card-title">可编辑表格演示</h2>
          <p class="card-description">
            功能丰富的可编辑表格组件，支持Excel风格编辑、拖拽排序、撤销重做、复制粘贴等功能
          </p>
          <ul class="feature-list">
            <li>Excel 风格交互</li>
            <li>撤销/重做功能</li>
            <li>行拖拽排序</li>
            <li>复制粘贴支持</li>
            <li>键盘导航</li>
            <li>行删除图标</li>
          </ul>
          <router-link to="/table" class="demo-button primary">
            查看演示
          </router-link>
        </div>

        <!-- ERP系统卡片 -->
        <div class="demo-card">
          <div class="card-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
              <path d="M3 9L12 2L21 9V20C21 20.5 20.5 21 20 21H4C3.5 21 3 20.5 3 20V9Z" stroke="currentColor" stroke-width="2" fill="none"/>
              <path d="M9 22V12H15V22" stroke="currentColor" stroke-width="2"/>
            </svg>
          </div>
          <h2 class="card-title">ERP系统演示</h2>
          <p class="card-description">
            企业资源规划系统界面演示，包含采购和销售模块的完整菜单结构和页面布局
          </p>
          <ul class="feature-list">
            <li>可收缩侧边栏</li>
            <li>采购管理模块</li>
            <li>销售管理模块</li>
            <li>响应式设计</li>
            <li>现代化界面</li>
            <li>用户友好交互</li>
          </ul>
          <router-link to="/erp" class="demo-button secondary">
            进入系统
          </router-link>
        </div>
      </main>

      <footer class="footer">
        <p>&copy; 2024 项目演示平台. 基于 Vue 3 + Vite + VXE Table 构建</p>
      </footer>
    </div>
  </div>
</template>

<script setup>
// 这个组件不需要额外的逻辑
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 20px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

/* 英雄区域 */
.hero-section {
  text-align: center;
  margin-bottom: 60px;
  color: white;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-subtitle {
  font-size: 1.25rem;
  opacity: 0.9;
  margin-bottom: 0;
}

/* 演示网格 */
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 40px;
  margin-bottom: 60px;
}

/* 演示卡片 */
.demo-card {
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-align: center;
}

.demo-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.card-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  margin-bottom: 24px;
  color: white;
}

.card-title {
  font-size: 1.75rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 16px;
}

.card-description {
  color: #6c757d;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 24px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0 0 32px 0;
  text-align: left;
}

.feature-list li {
  padding: 8px 0;
  color: #495057;
  position: relative;
  padding-left: 24px;
}

.feature-list li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #28a745;
  font-weight: bold;
}

/* 按钮样式 */
.demo-button {
  display: inline-block;
  padding: 14px 32px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.demo-button.primary {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
}

.demo-button.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.demo-button.secondary {
  background: transparent;
  color: #667eea;
  border-color: #667eea;
}

.demo-button.secondary:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

/* 页脚 */
.footer {
  text-align: center;
  color: white;
  opacity: 0.8;
  font-size: 0.9rem;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .home-page {
    padding: 20px 15px;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .demo-grid {
    grid-template-columns: 1fr;
    gap: 30px;
    margin-bottom: 40px;
  }
  
  .demo-card {
    padding: 30px 20px;
  }
  
  .card-title {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .demo-card {
    padding: 24px 16px;
  }
  
  .card-icon {
    width: 60px;
    height: 60px;
  }
  
  .card-icon svg {
    width: 32px;
    height: 32px;
  }
}
</style>
