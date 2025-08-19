import axios from 'axios'

// 创建axios实例
const request = axios.create({
  baseURL: process.env.VUE_APP_BASE_API || '/api', // api的base_url
  timeout: 10000 // 请求超时时间
})

// request拦截器
request.interceptors.request.use(
  config => {
    // 在发送请求之前做些什么
    const token = localStorage.getItem('token')
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  error => {
    // 对请求错误做些什么
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// response 拦截器
request.interceptors.response.use(
  response => {
    // 对响应数据做点什么
    const res = response.data
    
    // 如果自定义代码不是200，则判断为错误
    if (res.code !== 200) {
      console.error('Response error:', res.message || 'Error')
      
      // 401: 未授权，跳转登录页
      if (res.code === 401) {
        // 清除token
        localStorage.removeItem('token')
        // 跳转到登录页
        window.location.href = '/login'
      }
      
      return Promise.reject(new Error(res.message || 'Error'))
    } else {
      return res
    }
  },
  error => {
    // 对响应错误做点什么
    console.error('Response error:', error.message)
    
    if (error.response) {
      // 请求已发出，但服务器响应的状态码不在 2xx 范围内
      const { status, data } = error.response
      
      switch (status) {
        case 401:
          // 未授权
          localStorage.removeItem('token')
          window.location.href = '/login'
          break
        case 403:
          // 禁止访问
          console.error('Access denied')
          break
        case 404:
          // 资源不存在
          console.error('Resource not found')
          break
        case 500:
          // 服务器错误
          console.error('Server error')
          break
        default:
          console.error(`Error ${status}: ${data?.message || error.message}`)
      }
    } else if (error.request) {
      // 请求已发出，但没有收到响应
      console.error('Network error: No response received')
    } else {
      // 发送请求时出了点问题
      console.error('Request setup error:', error.message)
    }
    
    return Promise.reject(error)
  }
)

export default request
