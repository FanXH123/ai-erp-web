<template>
  <div class="login-container">
    <div class="login-wrapper">
      <!-- 登录表单卡片 -->
      <div class="login-card">
        <!-- 头部Logo和标题 -->
        <div class="login-header">
          <div class="logo">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#007bff" stroke-width="2" stroke-linejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="#007bff" stroke-width="2" stroke-linejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#007bff" stroke-width="2" stroke-linejoin="round"/>
            </svg>
          </div>
          <h1 class="login-title">ERP管理系统</h1>
          <p class="login-subtitle">请登录您的账户</p>
        </div>

        <!-- 登录表单 -->
        <form @submit.prevent="handleLogin" class="login-form">
          <!-- 租户选择 -->
          <div class="form-group">
            <label for="tenant" class="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="label-icon">
                <path d="M19 21V5C19 3.89543 18.1046 3 17 3H7C5.89543 3 5 3.89543 5 5V21L12 17L19 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              租户
            </label>
            <select 
              id="tenant" 
              v-model="loginForm.tenant" 
              class="form-control"
              :class="{ 'error': errors.tenant }"
              required
            >
              <option value="">请选择租户</option>
              <option value="default">默认租户</option>
              <option value="company-a">公司A</option>
              <option value="company-b">公司B</option>
              <option value="company-c">公司C</option>
            </select>
            <span v-if="errors.tenant" class="error-message">{{ errors.tenant }}</span>
          </div>

          <!-- 用户名输入 -->
          <div class="form-group">
            <label for="username" class="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="label-icon">
                <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              用户名
            </label>
            <input 
              id="username"
              type="text" 
              v-model="loginForm.username" 
              class="form-control"
              :class="{ 'error': errors.username }"
              placeholder="请输入用户名"
              required
              autocomplete="username"
            />
            <span v-if="errors.username" class="error-message">{{ errors.username }}</span>
          </div>

          <!-- 密码输入 -->
          <div class="form-group">
            <label for="password" class="form-label">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" class="label-icon">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" stroke-width="2"/>
                <circle cx="12" cy="16" r="1" stroke="currentColor" stroke-width="2"/>
                <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" stroke-width="2"/>
              </svg>
              密码
            </label>
            <div class="password-input-wrapper">
              <input 
                id="password"
                :type="showPassword ? 'text' : 'password'" 
                v-model="loginForm.password" 
                class="form-control"
                :class="{ 'error': errors.password }"
                placeholder="请输入密码"
                required
                autocomplete="current-password"
              />
              <button 
                type="button" 
                class="password-toggle"
                @click="showPassword = !showPassword"
                :title="showPassword ? '隐藏密码' : '显示密码'"
              >
                <svg v-if="showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M17.94 17.94C16.2306 19.243 14.1491 19.9649 12 20C5 20 1 12 1 12C2.24389 9.68192 4.231 7.81663 6.62 6.68" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M9.9 4.24C10.5883 4.0789 11.2931 3.99836 12 4C19 4 23 12 23 12C22.393 13.1356 21.6691 14.2048 20.84 15.19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M14.12 14.12C13.8454 14.4148 13.5141 14.6512 13.1462 14.8151C12.7782 14.9791 12.3809 15.0673 11.9781 15.0744C11.5753 15.0815 11.1749 15.0074 10.8016 14.8565C10.4283 14.7056 10.0887 14.4811 9.80385 14.1962C9.51900 13.9113 9.29449 13.5717 9.14359 13.1984C8.99269 12.8251 8.91855 12.4247 8.92563 12.0219C8.93271 11.6191 9.02091 11.2218 9.18488 10.8538C9.34884 10.4858 9.58525 10.1546 9.88 9.88" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M1 1L23 23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>
            <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
          </div>

          <!-- 记住我选项 -->
          <div class="form-group checkbox-group">
            <label class="checkbox-label">
              <input 
                type="checkbox" 
                v-model="loginForm.rememberMe" 
                class="checkbox-input"
              />
              <span class="checkbox-custom"></span>
              <span class="checkbox-text">记住我</span>
            </label>
            <a href="#" class="forgot-password">忘记密码？</a>
          </div>

          <!-- 登录按钮 -->
          <button
            type="submit"
            class="login-button"
            :disabled="loading"
            :class="{ 'loading': loading }"
          >
            <svg v-if="loading" class="loading-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="31.416" stroke-dashoffset="31.416">
                <animate attributeName="stroke-dasharray" dur="2s" values="0 31.416;15.708 15.708;0 31.416" repeatCount="indefinite"/>
                <animate attributeName="stroke-dashoffset" dur="2s" values="0;-15.708;-31.416" repeatCount="indefinite"/>
              </circle>
            </svg>
            <span v-if="!loading">登录</span>
            <span v-else>登录中...</span>
          </button>

          <!-- 跳转到空白页面的按钮 -->
          <button
            type="button"
            class="blank-page-button"
            @click="goToBlankPage"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <polyline points="14,2 14,8 20,8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            访问空白页面
          </button>

          <!-- 错误提示 -->
          <div v-if="loginError" class="error-alert">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
              <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" stroke-width="2"/>
              <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" stroke-width="2"/>
            </svg>
            {{ loginError }}
          </div>
        </form>

        <!-- 页脚信息 -->
        <div class="login-footer">
          <p>&copy; 2024 ERP管理系统. 保留所有权利.</p>
        </div>
      </div>
    </div>

    <!-- 背景装饰 -->
    <div class="background-decoration">
      <div class="decoration-circle circle-1"></div>
      <div class="decoration-circle circle-2"></div>
      <div class="decoration-circle circle-3"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 响应式数据
const loading = ref(false)
const showPassword = ref(false)
const loginError = ref('')

const loginForm = reactive({
  tenant: '',
  username: '',
  password: '',
  rememberMe: false
})

const errors = reactive({
  tenant: '',
  username: '',
  password: ''
})

// 表单验证
const validateForm = () => {
  // 清空之前的错误
  Object.keys(errors).forEach(key => {
    errors[key] = ''
  })

  let isValid = true

  // 验证租户
  if (!loginForm.tenant) {
    errors.tenant = '请选择租户'
    isValid = false
  }

  // 验证用户名
  if (!loginForm.username) {
    errors.username = '请输入用户名'
    isValid = false
  } else if (loginForm.username.length < 3) {
    errors.username = '用户名至少3个字符'
    isValid = false
  }

  // 验证密码
  if (!loginForm.password) {
    errors.password = '请输入密码'
    isValid = false
  } else if (loginForm.password.length < 6) {
    errors.password = '密码至少6个字符'
    isValid = false
  }

  return isValid
}

// 处理登录
const handleLogin = async () => {
  if (!validateForm()) {
    return
  }

  loading.value = true
  loginError.value = ''

  try {
    // 模拟登录API调用
    await new Promise(resolve => setTimeout(resolve, 1500))

    // 模拟登录验证
    if (loginForm.username === 'admin' && loginForm.password === '123456') {
      // 保存登录信息
      const loginInfo = {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: 1,
          username: loginForm.username,
          tenant: loginForm.tenant,
          name: '管理员',
          avatar: '',
          permissions: ['admin']
        }
      }

      // 存储到localStorage
      localStorage.setItem('token', loginInfo.token)
      localStorage.setItem('user', JSON.stringify(loginInfo.user))

      // 如果选择了记住我，保存登录表单
      if (loginForm.rememberMe) {
        localStorage.setItem('rememberedLogin', JSON.stringify({
          tenant: loginForm.tenant,
          username: loginForm.username
        }))
      } else {
        localStorage.removeItem('rememberedLogin')
      }

      // 跳转到原始页面或ERP主页
      const redirectPath = route.query.redirect || '/erp'
      router.push(redirectPath)
    } else {
      loginError.value = '用户名或密码错误'
    }
  } catch (error) {
    loginError.value = '登录失败，请稍后重试'
    console.error('Login error:', error)
  } finally {
    loading.value = false
  }
}

// 跳转到空白页面
const goToBlankPage = () => {
  router.push('/blank')
}

// 页面加载时恢复记住的登录信息
const loadRememberedLogin = () => {
  const remembered = localStorage.getItem('rememberedLogin')
  if (remembered) {
    try {
      const loginInfo = JSON.parse(remembered)
      loginForm.tenant = loginInfo.tenant
      loginForm.username = loginInfo.username
      loginForm.rememberMe = true
    } catch (error) {
      console.error('Failed to load remembered login:', error)
    }
  }
}

// 初始化
loadRememberedLogin()
</script>

<style scoped>

.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
}

.login-wrapper {
  width: 100%;
  max-width: 420px;
  padding: 20px;
  position: relative;
  z-index: 10;
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* 头部样式 */
.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  margin-bottom: 20px;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 8px;
}

.login-subtitle {
  font-size: 16px;
  color: #6c757d;
  margin: 0;
}

/* 表单样式 */
.login-form {
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: flex;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  color: #495057;
  margin-bottom: 8px;
}

.label-icon {
  margin-right: 8px;
  color: #6c757d;
}

.form-control {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  background-color: #fff;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-control:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.form-control.error {
  border-color: #dc3545;
}

.form-control.error:focus {
  border-color: #dc3545;
  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
}

/* 密码输入框样式 */
.password-input-wrapper {
  position: relative;
}

.password-input-wrapper .form-control {
  padding-right: 48px;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #6c757d;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: color 0.2s ease;
}

.password-toggle:hover {
  color: #495057;
}

/* 复选框样式 */
.checkbox-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 14px;
  color: #495057;
}

.checkbox-input {
  display: none;
}

.checkbox-custom {
  width: 18px;
  height: 18px;
  border: 2px solid #e9ecef;
  border-radius: 4px;
  margin-right: 8px;
  position: relative;
  transition: all 0.2s ease;
}

.checkbox-input:checked + .checkbox-custom {
  background-color: #007bff;
  border-color: #007bff;
}

.checkbox-input:checked + .checkbox-custom::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 2px;
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.forgot-password {
  font-size: 14px;
  color: #007bff;
  text-decoration: none;
  transition: color 0.2s ease;
}

.forgot-password:hover {
  color: #0056b3;
  text-decoration: underline;
}

/* 登录按钮样式 */
.login-button {
  width: 100%;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #007bff, #0056b3);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 123, 255, 0.3);
}

.login-button:active:not(:disabled) {
  transform: translateY(0);
}

.login-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

/* 空白页面按钮样式 */
.blank-page-button {
  width: 100%;
  padding: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #6c757d;
  background: transparent;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 20px;
}

.blank-page-button:hover {
  color: #495057;
  border-color: #ced4da;
  background-color: #f8f9fa;
  transform: translateY(-1px);
}

.blank-page-button:active {
  transform: translateY(0);
}

.loading-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 错误提示样式 */
.error-message {
  display: block;
  font-size: 12px;
  color: #dc3545;
  margin-top: 4px;
}

.error-alert {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  font-size: 14px;
  margin-bottom: 20px;
}

/* 页脚样式 */
.login-footer {
  text-align: center;
  padding-top: 20px;
  border-top: 1px solid #e9ecef;
}

.login-footer p {
  font-size: 12px;
  color: #6c757d;
  margin: 0;
}

/* 背景装饰 */
.background-decoration {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 1;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  animation: float 6s ease-in-out infinite;
}

.circle-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.circle-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 10%;
  animation-delay: 2s;
}

.circle-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 60%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 0.3;
  }
}

/* 响应式设计 */
@media (max-width: 480px) {
  .login-wrapper {
    padding: 15px;
  }

  .login-card {
    padding: 30px 20px;
    border-radius: 16px;
  }

  .login-title {
    font-size: 24px;
  }

  .form-control {
    font-size: 16px; /* 防止iOS缩放 */
  }

  .checkbox-group {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}

@media (max-height: 700px) {
  .login-card {
    padding: 30px;
  }

  .login-header {
    margin-bottom: 30px;
  }

  .form-group {
    margin-bottom: 20px;
  }
}
</style>
