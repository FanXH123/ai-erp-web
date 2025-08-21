<!-- 销售订单列表页面 -->
<template>
  <div class="sales-order-list">
    <!-- 搜索和操作区域 -->
    <div class="search-container">
      <div class="search-form">
        <div class="search-row">
          <div class="search-item">
            <label>客户名称：</label>
            <input 
              v-model="searchForm.customerName" 
              type="text" 
              placeholder="请输入客户名称"
              class="search-input"
            />
          </div>
          <div class="search-item">
            <label>项目名称：</label>
            <input 
              v-model="searchForm.projectName" 
              type="text" 
              placeholder="请输入项目名称"
              class="search-input"
            />
          </div>
          <div class="search-item">
            <label>单据编号：</label>
            <input 
              v-model="searchForm.orderNo" 
              type="text" 
              placeholder="请输入单据编号"
              class="search-input"
            />
          </div>
        </div>
        
        <div class="search-row">
          <div class="search-item">
            <label>单据状态：</label>
            <select v-model="searchForm.status" class="search-select">
              <option value="">全部状态</option>
              <option value="待审核">待审核</option>
              <option value="已审核">已审核</option>
              <option value="执行中">执行中</option>
              <option value="已完成">已完成</option>
              <option value="已取消">已取消</option>
            </select>
          </div>
          <div class="search-item">
            <label>开始日期：</label>
            <input 
              v-model="searchForm.startDate" 
              type="date" 
              class="search-input"
            />
          </div>
          <div class="search-item">
            <label>结束日期：</label>
            <input 
              v-model="searchForm.endDate" 
              type="date" 
              class="search-input"
            />
          </div>
        </div>
        
        <div class="actions-row">
          <!-- 左侧：新增和导出按钮 -->
          <div class="left-actions">
            <button class="btn btn-primary" @click="openNewOrderTab">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
                <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              新增订单
            </button>
            <button class="btn btn-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
                <path d="M21 15V19C21 19.5 20.5 20 20 20H4C3.5 20 3 19.5 3 19V15" stroke="currentColor" stroke-width="2"/>
                <path d="M7 10L12 15L17 10" stroke="currentColor" stroke-width="2"/>
                <path d="M12 15V3" stroke="currentColor" stroke-width="2"/>
              </svg>
              导出数据
            </button>
          </div>
          
          <!-- 右侧：搜索和重置按钮 -->
          <div class="right-actions">
            <button class="btn btn-primary" @click="handleSearch">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
                <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
                <path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="2"/>
              </svg>
              搜索
            </button>
            <button class="btn btn-secondary" @click="handleReset">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="margin-right: 6px;">
                <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" stroke="currentColor" stroke-width="2"/>
                <path d="M21 3v5h-5" stroke="currentColor" stroke-width="2"/>
                <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" stroke="currentColor" stroke-width="2"/>
                <path d="M8 16H3v5" stroke="currentColor" stroke-width="2"/>
              </svg>
              重置
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 表格容器 -->
    <div class="table-container">
      <vxe-table
        ref="tableRef"
        :data="tableData"
        border
        stripe
        height="100%"
        :checkbox-config="{ checkField: 'checked' }"
        :row-config="{ isHover: true }"
        :column-config="{ resizable: true }"
        :loading="false"
        :scroll-x="{ enabled: true }"
        :scroll-y="{ enabled: true }"
        show-overflow="title"
        auto-resize
      >
        <!-- 全选框列 -->
        <vxe-column type="checkbox" width="50" fixed="left"></vxe-column>
        
        <!-- 数据列 -->
        <vxe-column field="customerName" title="客户名称" width="160" show-overflow></vxe-column>
        <vxe-column field="status" title="单据状态" width="100">
          <template #default="{ row }">
            <span class="status-tag" :class="getStatusClass(row.status)">
              {{ row.status }}
            </span>
          </template>
        </vxe-column>
        <vxe-column field="date" title="日期" width="110"></vxe-column>
        <vxe-column field="orderNo" title="单据编号" width="160" show-overflow></vxe-column>
        <vxe-column field="projectName" title="项目名称" width="150" show-overflow></vxe-column>
        <vxe-column field="totalPieces" title="片/个数合计" width="110" align="right"></vxe-column>
        <vxe-column field="unDeliveredPieces" title="未发货片/个数" width="120" align="right"></vxe-column>
        <vxe-column field="materialAmount" title="料款合计" width="110" align="right">
          <template #default="{ row }">
            ¥{{ formatMoney(row.materialAmount) }}
          </template>
        </vxe-column>
        <vxe-column field="processingAmount" title="加工款合计" width="120" align="right">
          <template #default="{ row }">
            ¥{{ formatMoney(row.processingAmount) }}
          </template>
        </vxe-column>
        <vxe-column field="otherFees" title="其它费用" width="110" align="right">
          <template #default="{ row }">
            ¥{{ formatMoney(row.otherFees) }}
          </template>
        </vxe-column>
        <vxe-column field="totalAmount" title="总计款" width="110" align="right">
          <template #default="{ row }">
            ¥{{ formatMoney(row.totalAmount) }}
          </template>
        </vxe-column>
        <vxe-column field="receivedAmount" title="已收款" width="110" align="right">
          <template #default="{ row }">
            ¥{{ formatMoney(row.receivedAmount) }}
          </template>
        </vxe-column>
        <vxe-column field="salesperson" title="业务员" width="90"></vxe-column>
        <vxe-column field="remarks" title="备注" min-width="150" show-overflow></vxe-column>
        
        <!-- 操作列 -->
        <vxe-column title="操作" width="60" fixed="right">
          <template #default="{ row, rowIndex }">
            <button 
              class="btn-delete" 
              @click="deleteRow(rowIndex)"
              title="删除"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10 11V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M14 11V17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </template>
        </vxe-column>
      </vxe-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 定义 emit
const emit = defineEmits(['open-tab'])

// 响应式数据
const tableRef = ref()
const loading = ref(false)
const tableData = ref([])
const originalData = ref([]) // 原始数据，用于搜索过滤

// 搜索表单
const searchForm = ref({
  customerName: '',
  projectName: '',
  orderNo: '',
  status: '',
  startDate: '',
  endDate: ''
})

// 测试数据
const mockData = [
  {
    id: 1,
    customerName: '深圳科技发展有限公司',
    status: '待审核',
    date: '2024-01-15',
    orderNo: 'SO202401150001',
    projectName: '智能设备销售项目A',
    totalPieces: 800,
    unDeliveredPieces: 600,
    materialAmount: 45000.00,
    processingAmount: 12000.00,
    otherFees: 1800.00,
    totalAmount: 58800.00,
    receivedAmount: 20000.00,
    salesperson: '王小明',
    remarks: '重要客户，优先处理'
  },
  {
    id: 2,
    customerName: '上海制造业集团',
    status: '已审核',
    date: '2024-01-14',
    orderNo: 'SO202401140002',
    projectName: '精密零件销售项目B',
    totalPieces: 1200,
    unDeliveredPieces: 0,
    materialAmount: 60000.00,
    processingAmount: 18000.00,
    otherFees: 2500.00,
    totalAmount: 80500.00,
    receivedAmount: 80500.00,
    salesperson: '李小红',
    remarks: '已完成交付'
  },
  {
    id: 3,
    customerName: '北京电子科技公司',
    status: '执行中',
    date: '2024-01-13',
    orderNo: 'SO202401130003',
    projectName: '电子元件销售',
    totalPieces: 2500,
    unDeliveredPieces: 1500,
    materialAmount: 120000.00,
    processingAmount: 35000.00,
    otherFees: 5000.00,
    totalAmount: 160000.00,
    receivedAmount: 80000.00,
    salesperson: '张小强',
    remarks: '分批交货，进行中'
  },
  {
    id: 4,
    customerName: '广州机械制造厂',
    status: '已完成',
    date: '2024-01-12',
    orderNo: 'SO202401120004',
    projectName: '机械配件销售',
    totalPieces: 600,
    unDeliveredPieces: 0,
    materialAmount: 35000.00,
    processingAmount: 10000.00,
    otherFees: 1200.00,
    totalAmount: 46200.00,
    receivedAmount: 46200.00,
    salesperson: '赵小丽',
    remarks: '项目已完成验收'
  },
  {
    id: 5,
    customerName: '深圳科技发展有限公司',
    status: '已取消',
    date: '2024-01-11',
    orderNo: 'SO202401110005',
    projectName: '智能设备销售项目C',
    totalPieces: 400,
    unDeliveredPieces: 400,
    materialAmount: 25000.00,
    processingAmount: 7000.00,
    otherFees: 1000.00,
    totalAmount: 33000.00,
    receivedAmount: 0.00,
    salesperson: '王小明',
    remarks: '客户取消订单'
  }
]

// 方法
const formatMoney = (amount) => {
  if (amount == null) return '0.00'
  return Number(amount).toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

const getStatusClass = (status) => {
  const statusMap = {
    '待审核': 'status-pending',
    '已审核': 'status-approved',
    '执行中': 'status-processing',
    '已完成': 'status-completed',
    '已取消': 'status-cancelled'
  }
  return statusMap[status] || 'status-default'
}

const deleteRow = (rowIndex) => {
  if (confirm('确定要删除这条记录吗？')) {
    // 从原始数据中找到对应的记录并删除
    const rowData = tableData.value[rowIndex]
    const originalIndex = originalData.value.findIndex(item => item.id === rowData.id)
    if (originalIndex > -1) {
      originalData.value.splice(originalIndex, 1)
    }
    // 重新执行搜索以更新显示
    handleSearch()
  }
}

// 搜索功能
const handleSearch = () => {
  let filteredData = [...originalData.value]

  // 客户名称搜索
  if (searchForm.value.customerName.trim()) {
    filteredData = filteredData.filter(item =>
      item.customerName.toLowerCase().includes(searchForm.value.customerName.toLowerCase())
    )
  }

  // 项目名称搜索
  if (searchForm.value.projectName.trim()) {
    filteredData = filteredData.filter(item =>
      item.projectName.toLowerCase().includes(searchForm.value.projectName.toLowerCase())
    )
  }

  // 单据编号搜索
  if (searchForm.value.orderNo.trim()) {
    filteredData = filteredData.filter(item =>
      item.orderNo.toLowerCase().includes(searchForm.value.orderNo.toLowerCase())
    )
  }

  // 单据状态搜索
  if (searchForm.value.status) {
    filteredData = filteredData.filter(item => item.status === searchForm.value.status)
  }

  // 日期范围搜索
  if (searchForm.value.startDate) {
    filteredData = filteredData.filter(item => item.date >= searchForm.value.startDate)
  }

  if (searchForm.value.endDate) {
    filteredData = filteredData.filter(item => item.date <= searchForm.value.endDate)
  }

  tableData.value = filteredData
}

// 重置搜索
const handleReset = () => {
  searchForm.value = {
    customerName: '',
    projectName: '',
    orderNo: '',
    status: '',
    startDate: '',
    endDate: ''
  }
  tableData.value = [...originalData.value]
}

// 打开新增订单标签页
const openNewOrderTab = () => {
  // 通过事件向父组件发送打开标签页的请求
  emit('open-tab', {
    title: '新增销售订单',
    component: 'SalesOrderCreate',
    pageKey: 'new-sales-order'
  })
}

// 生命周期
onMounted(() => {
  // 模拟加载数据
  loading.value = true
  setTimeout(() => {
    originalData.value = [...mockData]
    tableData.value = [...mockData]
    loading.value = false
  }, 500)
})
</script>

<style scoped>
.sales-order-list {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
}

/* 搜索和操作区域 */
.search-container {
  background-color: white;
  border-bottom: 1px solid #e9ecef;
  flex-shrink: 0;
}

.search-form {
  padding: 20px;
}

.search-row {
  display: flex;
  gap: 20px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.search-item {
  display: flex;
  align-items: center;
  min-width: 200px;
  flex: 1;
}

.search-item label {
  font-size: 14px;
  color: #495057;
  margin-right: 8px;
  white-space: nowrap;
  font-weight: 500;
}

.search-input,
.search-select {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  background-color: white;
}

.search-input:focus,
.search-select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.search-input::placeholder {
  color: #6c757d;
}

/* 操作按钮行 */
.actions-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
  gap: 20px;
}

.left-actions,
.right-actions {
  display: flex;
  gap: 12px;
}

.left-actions .btn,
.right-actions .btn {
  display: flex;
  align-items: center;
  min-width: 80px;
  justify-content: center;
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

/* 表格容器 */
.table-container {
  flex: 1;
  padding: 20px;
  overflow: hidden;
  min-height: 0; /* 重要：允许flex子项收缩 */
}

/* VXE Table 样式覆盖 */
.table-container :deep(.vxe-table) {
  font-size: 14px;
}

.table-container :deep(.vxe-header--column) {
  font-size: 14px;
  font-weight: 600;
  background-color: #f8f9fa;
}

.table-container :deep(.vxe-body--column) {
  font-size: 14px;
}

.table-container :deep(.vxe-table--border-line) {
  border-color: #e9ecef;
}

/* 状态标签 */
.status-tag {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
}

.status-pending {
  background-color: #fff3cd;
  color: #856404;
  border: 1px solid #ffeaa7;
}

.status-approved {
  background-color: #d1ecf1;
  color: #0c5460;
  border: 1px solid #bee5eb;
}

.status-processing {
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.status-completed {
  background-color: #e2e3e5;
  color: #383d41;
  border: 1px solid #d6d8db;
}

.status-cancelled {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.status-default {
  background-color: #f8f9fa;
  color: #6c757d;
  border: 1px solid #dee2e6;
}

/* 删除按钮 */
.btn-delete {
  background: none;
  border: none;
  color: #dc3545;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.btn-delete:hover {
  background-color: #dc3545;
  color: white;
  transform: scale(1.1);
}

.btn-delete:active {
  transform: scale(0.95);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .search-form {
    padding: 15px;
  }

  .search-row {
    flex-direction: column;
    gap: 12px;
  }

  .search-item {
    min-width: auto;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }

  .search-item label {
    margin-right: 0;
  }

  .search-input,
  .search-select {
    width: 100%;
  }

  .actions-row {
    flex-direction: column;
    gap: 16px;
    margin-top: 16px;
  }

  .left-actions,
  .right-actions {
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
</style>
