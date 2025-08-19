<!-- 新增采购订单页面 (原 NewPurchaseOrderTab.vue) -->
<template>
  <div class="purchase-order-create">
    <!-- 表单头部信息 -->
    <div class="form-header">
      <div class="header-row">
        <div class="form-item">
          <label>供应商名称：</label>
          <select v-model="orderForm.supplierName" class="form-select">
            <option value="">请选择供应商</option>
            <option value="北京科技有限公司">北京科技有限公司</option>
            <option value="上海精密器械厂">上海精密器械厂</option>
            <option value="深圳电子科技公司">深圳电子科技公司</option>
            <option value="广州机械制造厂">广州机械制造厂</option>
          </select>
        </div>
        <div class="form-item">
          <label>项目名称：</label>
          <select v-model="orderForm.projectName" class="form-select">
            <option value="">请选择项目</option>
            <option value="智能制造项目A">智能制造项目A</option>
            <option value="精密加工项目B">精密加工项目B</option>
            <option value="电子元件采购">电子元件采购</option>
            <option value="机械零件采购">机械零件采购</option>
          </select>
        </div>
        <div class="form-item">
          <label>日期：</label>
          <input 
            v-model="orderForm.date" 
            type="date" 
            class="form-input"
            readonly
          />
        </div>
        <div class="form-item">
          <label>单据编号：</label>
          <input 
            v-model="orderForm.orderNo" 
            type="text" 
            class="form-input"
            readonly
          />
        </div>
      </div>
    </div>

    <!-- 表格区域 -->
    <div class="table-section">
      <div class="section-header">
        <h3>订单明细</h3>
        <div class="table-actions">
          <button class="btn btn-primary" @click="saveOrder">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
              <path d="M19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 2.58579C3.96086 2.21071 4.46957 2 5 2H16L21 7V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21Z" stroke="currentColor" stroke-width="2"/>
              <path d="M17 21V13H7V21" stroke="currentColor" stroke-width="2"/>
              <path d="M7 3V8H15" stroke="currentColor" stroke-width="2"/>
            </svg>
            保存订单
          </button>
          <button class="btn btn-secondary" @click="cancelOrder">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            取消
          </button>
        </div>
      </div>
      
      <div class="content-placeholder">
        <p>表格已移除</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 响应式数据
const orderForm = ref({
  supplierName: '',
  projectName: '',
  date: '',
  orderNo: ''
})

// 表格相关数据已移除

// 方法
const generateOrderNo = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const time = String(now.getHours()).padStart(2, '0') + String(now.getMinutes()).padStart(2, '0')
  return `PO${year}${month}${day}${time}`
}

const getCurrentDate = () => {
  const now = new Date()
  return now.toISOString().split('T')[0]
}

const saveOrder = () => {
  // 验证表单
  if (!orderForm.value.supplierName) {
    alert('请选择供应商名称')
    return
  }
  if (!orderForm.value.projectName) {
    alert('请选择项目名称')
    return
  }
  
  // 这里可以调用API保存数据
  console.log('保存订单:', {
    form: orderForm.value
  })
  
  alert('订单保存成功！')
}

const cancelOrder = () => {
  if (confirm('确定要取消吗？未保存的数据将丢失。')) {
    // 重置表单
    orderForm.value = {
      supplierName: '',
      projectName: '',
      date: getCurrentDate(),
      orderNo: generateOrderNo()
    }
    
    // 表格数据已移除
  }
}

// 表格相关方法已移除

// 表格键盘事件处理已移除

// 格式化方法已移除

// 生命周期
onMounted(() => {
  // 初始化表单数据
  orderForm.value.date = getCurrentDate()
  orderForm.value.orderNo = generateOrderNo()
})
</script>

<style scoped>
.purchase-order-create {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
}

/* 表单头部 */
.form-header {
  background-color: white;
  border-bottom: 1px solid #e9ecef;
  flex-shrink: 0;
  padding: 20px;
}

.header-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.form-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.form-item label {
  font-size: 14px;
  color: #495057;
  white-space: nowrap;
  font-weight: 500;
  min-width: 80px;
}

.form-input,
.form-select {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  background-color: white;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.form-input[readonly] {
  background-color: #f8f9fa;
  color: #6c757d;
}

/* 内容区域 */
.content-placeholder {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
  color: #6c757d;
  font-size: 16px;
}

/* 按钮样式 */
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
  justify-content: center;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover {
  background-color: #0056b3;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #545b62;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .form-header {
    padding: 15px;
  }
  
  .header-row {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .form-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  
  .form-item label {
    min-width: auto;
  }
  
  .form-input,
  .form-select {
    width: 100%;
  }
  
  .section-header {
    padding: 15px;
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  
}
/* 表格相关样式已移除 */
</style>
