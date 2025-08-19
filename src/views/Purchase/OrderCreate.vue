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
      
      <div class="table-container">
        <EditableTable
          ref="editableTableRef"
          v-model:data="tableData"
          :columns="tableColumns"
          :show-toolbar="true"
          :show-info="false"
          :show-checkbox="false"
          :show-seq="true"
          :show-row-actions="true"
          :show-add-button="true"
          :show-delete-button="false"
          :show-save-button="false"
          :show-clear-button="false"
          :show-undo-buttons="false"
          :show-drag-button="false"
          :enable-drag="false"
          :enable-undo="false"
          @save="handleTableSave"
          @row-add="handleRowAdd"
          @row-delete="handleRowDelete"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import EditableTable from '../../components/Table/EditableTable.vue'

// 响应式数据
const editableTableRef = ref()
const orderForm = ref({
  supplierName: '',
  projectName: '',
  date: '',
  orderNo: ''
})

const tableData = ref([
  {
    id: 1,
    productName: '',
    specification: '',
    unit: '',
    quantity: 0,
    unitPrice: 0,
    totalPrice: 0,
    deliveryDate: '',
    remarks: ''
  }
])

// 表格列配置
const tableColumns = [
  { 
    field: 'productName', 
    title: '产品名称', 
    width: 150, 
    editRender: { name: 'input' } 
  },
  { 
    field: 'specification', 
    title: '规格型号', 
    width: 120, 
    editRender: { name: 'input' } 
  },
  { 
    field: 'unit', 
    title: '单位', 
    width: 80, 
    editRender: { name: 'input' } 
  },
  { 
    field: 'quantity', 
    title: '数量', 
    width: 100, 
    editRender: { name: 'input', props: { type: 'number' } } 
  },
  { 
    field: 'unitPrice', 
    title: '单价', 
    width: 100, 
    editRender: { name: 'input', props: { type: 'number', step: '0.01' } } 
  },
  { 
    field: 'totalPrice', 
    title: '总价', 
    width: 100, 
    editRender: { name: 'input', props: { type: 'number', step: '0.01' } } 
  },
  { 
    field: 'deliveryDate', 
    title: '交货日期', 
    width: 120, 
    editRender: { name: 'input', props: { type: 'date' } } 
  },
  { 
    field: 'remarks', 
    title: '备注', 
    width: 150, 
    editRender: { name: 'input' } 
  }
]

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
  
  // 验证表格数据
  const hasValidData = tableData.value.some(row => 
    row.productName && row.quantity > 0 && row.unitPrice > 0
  )
  
  if (!hasValidData) {
    alert('请至少填写一行有效的产品信息')
    return
  }
  
  // 这里可以调用API保存数据
  console.log('保存订单:', {
    form: orderForm.value,
    details: tableData.value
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
    
    // 重置表格
    tableData.value = [{
      id: 1,
      productName: '',
      specification: '',
      unit: '',
      quantity: 0,
      unitPrice: 0,
      totalPrice: 0,
      deliveryDate: '',
      remarks: ''
    }]
  }
}

const handleTableSave = (data) => {
  console.log('表格保存:', data)
}

const handleRowAdd = (row) => {
  console.log('添加行:', row)
}

const handleRowDelete = (rows) => {
  console.log('删除行:', rows)
}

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

/* 表格区域 */
.table-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.section-header {
  background-color: white;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.section-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 18px;
  font-weight: 600;
}

.table-actions {
  display: flex;
  gap: 12px;
}

.table-container {
  flex: 1;
  background-color: white;
  overflow: hidden;
  padding: 0 20px 20px 20px;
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
  
  .table-actions {
    width: 100%;
    justify-content: flex-end;
  }
  
  .table-container {
    padding: 0 15px 15px 15px;
  }
}
</style>
