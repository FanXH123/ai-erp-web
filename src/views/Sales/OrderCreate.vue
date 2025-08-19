<!-- 新增销售订单页面 -->
<template>
  <div class="sales-order-create">
    <div class="order-form-container">
      <!-- 订单基本信息表单 -->
      <div class="form-section">
        <h3 class="section-title">销售订单基本信息</h3>
        <div class="form-grid">
          <div class="form-item">
            <label>客户名称：</label>
            <select v-model="orderForm.customerName" class="form-input">
              <option value="">请选择客户</option>
              <option value="深圳科技发展有限公司">深圳科技发展有限公司</option>
              <option value="上海制造业集团">上海制造业集团</option>
              <option value="北京电子科技公司">北京电子科技公司</option>
              <option value="广州机械制造厂">广州机械制造厂</option>
            </select>
          </div>
          <div class="form-item">
            <label>项目名称：</label>
            <select v-model="orderForm.projectName" class="form-input">
              <option value="">请选择项目</option>
              <option value="智能设备销售项目">智能设备销售项目</option>
              <option value="精密零件销售项目">精密零件销售项目</option>
              <option value="电子元件销售项目">电子元件销售项目</option>
              <option value="机械配件销售项目">机械配件销售项目</option>
            </select>
          </div>
          <div class="form-item">
            <label>订单日期：</label>
            <input 
              v-model="orderForm.date" 
              type="date" 
              class="form-input"
            />
          </div>
          <div class="form-item">
            <label>单据编号：</label>
            <input 
              v-model="orderForm.orderNo" 
              type="text" 
              placeholder="系统自动生成"
              class="form-input"
              readonly
            />
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <div class="left-buttons">
          <button class="btn btn-success" @click="saveOrder">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
              <path d="M19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16L21 8V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M17 21V13H7V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M7 3V8H15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            保存订单
          </button>
        </div>
        <div class="right-buttons">
          <button class="btn btn-secondary" @click="cancelOrder">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            取消
          </button>
        </div>
      </div>
      
      <div class="table-container">
        <div class="table-placeholder">
          <p>表格组件已移除</p>
          <p>这里可以放置其他内容或新的表格实现</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 响应式数据
const orderForm = ref({
  customerName: '',
  projectName: '',
  date: '',
  orderNo: ''
})

// 表格数据已移除

// 方法
const generateOrderNo = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0')
  return `SO${year}${month}${day}${random}`
}

// 表格相关方法已移除

const saveOrder = () => {
  // 验证表单
  if (!orderForm.value.customerName) {
    alert('请选择客户名称')
    return
  }
  if (!orderForm.value.projectName) {
    alert('请选择项目名称')
    return
  }

  // 这里可以调用API保存数据
  console.log('保存销售订单:', {
    form: orderForm.value
  })

  alert('销售订单保存成功！')
}

const cancelOrder = () => {
  if (confirm('确定要取消吗？未保存的数据将丢失。')) {
    // 重置表单
    orderForm.value = {
      customerName: '',
      projectName: '',
      date: '',
      orderNo: ''
    }
    // 表格数据已移除
  }
}

// 生命周期
onMounted(() => {
  // 设置默认日期为今天
  const today = new Date().toISOString().split('T')[0]
  orderForm.value.date = today
  
  // 生成订单编号
  orderForm.value.orderNo = generateOrderNo()
})
</script>

<style scoped>
.sales-order-create {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
}

.order-form-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 表单区域 */
.form-section {
  background-color: white;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
  flex-shrink: 0;
}

.section-title {
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  border-bottom: 2px solid #007bff;
  padding-bottom: 8px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.form-item {
  display: flex;
  align-items: center;
}

.form-item label {
  font-size: 14px;
  color: #495057;
  margin-right: 8px;
  white-space: nowrap;
  font-weight: 500;
  min-width: 80px;
}

.form-input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  background-color: white;
}

.form-input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.form-input[readonly] {
  background-color: #f8f9fa;
  color: #6c757d;
}

/* 操作按钮区域 */
.action-buttons {
  background-color: white;
  padding: 15px 20px;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
}

.left-buttons,
.right-buttons {
  display: flex;
  gap: 12px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  min-width: 80px;
  justify-content: center;
}

.btn-success {
  background-color: #28a745;
  color: white;
}

.btn-success:hover {
  background-color: #218838;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #545b62;
}

/* 表格容器 */
.table-container {
  flex: 1;
  padding: 20px;
  overflow: hidden;
  min-height: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .form-section {
    padding: 15px;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .form-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }

  .form-item label {
    margin-right: 0;
    min-width: auto;
  }

  .form-input {
    width: 100%;
  }

  .action-buttons {
    flex-direction: column;
    gap: 12px;
    padding: 15px;
  }

  .left-buttons,
  .right-buttons {
    width: 100%;
    justify-content: center;
  }

  .table-container {
    padding: 15px;
  }

  .btn {
    padding: 6px 12px;
    font-size: 13px;
  }
}

/* 占位符样式 */
.table-placeholder {
  padding: 40px;
  text-align: center;
  background-color: #f8f9fa;
  border: 2px dashed #dee2e6;
  border-radius: 8px;
  color: #6c757d;
}

.table-placeholder p {
  margin: 8px 0;
  font-size: 16px;
}
</style>
