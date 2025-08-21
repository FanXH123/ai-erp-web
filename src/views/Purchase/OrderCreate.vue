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
      </div>
      
      <!-- 操作工具栏 -->
      <div class="operation-toolbar">
        <div class="toolbar-left">
          <button @click="addRow" class="btn add-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            添加行
          </button>
          <button @click="deleteSelected" :disabled="!hasSelection" class="btn delete-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M8 6V4C8 3.44772 8.44772 3 9 3H15C15.5523 3 16 3.44772 16 4V6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              <path d="M19 6V20C19 21.1046 18.8954 22 18 22H6C5.10457 22 5 21.1046 5 20V6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
            删除选中 ({{ selectedCount }})
          </button>
          <button @click="selectAll" class="btn select-btn">全选</button>
          <button @click="clearSelection" class="btn clear-btn">清空选择</button>
        </div>
        <div class="toolbar-right">
          <span class="selection-info">已选择 {{ selectedCount }} 行</span>
        </div>
      </div>

      <!-- 表格 -->
      <vxe-grid
        ref="tableRef"
        border
        height="400"
        show-overflow="title"
        keep-source
        :data="tableData"
        :row-config="rowConfig"
        :mouse-config="mouseConfig"
        :edit-config="editConfig"
        :keyboard-config="keyboardConfig"
        :columns="columns"
        :toolbar="toolbarConfig"
        :pager="pagerConfig"
        @checkbox-change="handleCheckboxChange"
        @checkbox-all="handleCheckboxAll"
        @row-dragstart="rowDragstartEvent"
        @row-dragend="rowDragendEvent"
        @edit-actived="onEditActived"
        @edit-closed="onEditClosed"
      >
        <!-- 操作列插槽 -->
        <template #action="{ row, rowIndex }">
          <div class="action-buttons">
            <button @click="deleteRow(row, rowIndex)" class="action-btn delete-btn" title="删除">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M3 6H5H21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M8 6V4C8 3.44772 8.44772 3 9 3H15C15.5523 3 16 3.44772 16 4V6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M19 6V20C19 21.1046 18.8954 22 18 22H6C5.10457 22 5 21.1046 5 20V6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M10 11V17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M14 11V17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
        </template>
      </vxe-grid>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'

// 响应式数据
const orderForm = ref({
  supplierName: '',
  projectName: '',
  date: '',
  orderNo: ''
})

// 表格相关数据
const tableRef = ref()
const isDragging = ref(false)
const tableData = ref([
  {
    id: 10001,
    stoneName: '大理石',
    stoneCode: 'DLS001',
    length: 1200,
    width: 800,
    thickness: 20,
    pieces: 5,
    unit: '片',
    quantity: 5,
    unitPrice: 150.00,
    amount: 750.00,
    processing: '切割、磨边',
    remarks: '优质大理石'
  },
  {
    id: 10002,
    stoneName: '花岗岩',
    stoneCode: 'HGY002',
    length: 1000,
    width: 600,
    thickness: 25,
    pieces: 3,
    unit: '片',
    quantity: 3,
    unitPrice: 200.00,
    amount: 600.00,
    processing: '抛光',
    remarks: '进口花岗岩'
  }
])

// 生成新的唯一ID
const generateNewId = () => {
  const ids = tableData.value
    .map(r => r.id)
    .filter(id => typeof id === 'number')
  const base = 10000
  const maxId = ids.length ? Math.max(...ids) : base
  return maxId + 1
}

// 撤销/重做栈
const undoStack = ref([])
const redoStack = ref([])
const UNDO_MAX = 50
const pushHistory = (reason = '') => {
  const snapshot = JSON.parse(JSON.stringify(tableData.value))
  undoStack.value.push(snapshot)
  if (undoStack.value.length > UNDO_MAX) undoStack.value.shift()
  redoStack.value = []
}

const undoLast = () => {
  if (undoStack.value.length === 0) {
    console.warn('没有可撤销的操作')
    return
  }
  const currentSnapshot = JSON.parse(JSON.stringify(tableData.value))
  redoStack.value.push(currentSnapshot)
  if (redoStack.value.length > UNDO_MAX) redoStack.value.shift()

  const snapshot = undoStack.value.pop()
  tableData.value = snapshot
  tableRef.value?.clearCheckboxRow()
  console.log('已撤销上一步操作')
}

const redoLast = () => {
  if (redoStack.value.length === 0) {
    console.warn('没有可重做的操作')
    return
  }
  const currentSnapshot = JSON.parse(JSON.stringify(tableData.value))
  undoStack.value.push(currentSnapshot)
  if (undoStack.value.length > UNDO_MAX) undoStack.value.shift()

  const snapshot = redoStack.value.pop()
  tableData.value = snapshot
  tableRef.value?.clearCheckboxRow()
  console.log('已重做上一步操作')
}

// 选中状态管理
const selectedRows = ref([])
const selectedCount = computed(() => selectedRows.value.length)
const hasSelection = computed(() => selectedCount.value > 0)

// 列配置
const columns = ref([
  {
    type: 'checkbox',
    width: 60,
    fixed: 'left'
  },
  {
    type: 'seq',
    width: 70,
    title: '序号'
  },
  {
    field: 'stoneName',
    title: '石材名称',
    width: 120,
    editRender: { name: 'input' },
    dragSort: true
  },
  {
    field: 'stoneCode',
    title: '石材编号',
    width: 120,
    editRender: { name: 'input' }
  },
  {
    field: 'length',
    title: '长mm',
    width: 100,
    editRender: { name: 'input', attrs: { type: 'number' } }
  },
  {
    field: 'width',
    title: '宽mm',
    width: 100,
    editRender: { name: 'input', attrs: { type: 'number' } }
  },
  {
    field: 'thickness',
    title: '厚/高mm',
    width: 100,
    editRender: { name: 'input', attrs: { type: 'number' } }
  },
  {
    field: 'pieces',
    title: '片/个数',
    width: 100,
    editRender: { name: 'input', attrs: { type: 'number' } }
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
    editRender: { name: 'input', attrs: { type: 'number' } }
  },
  {
    field: 'unitPrice',
    title: '单价',
    width: 100,
    editRender: { name: 'input', attrs: { type: 'number', step: '0.01' } },
    formatter: ({ cellValue }) => {
      const num = Number(cellValue)
      return !isNaN(num) && num !== 0 ? `¥${num.toFixed(2)}` : ''
    }
  },
  {
    field: 'amount',
    title: '金额',
    width: 120,
    formatter: ({ cellValue }) => {
      const num = Number(cellValue)
      return !isNaN(num) && num !== 0 ? `¥${num.toFixed(2)}` : ''
    }
  },
  {
    field: 'processing',
    title: '加工内容',
    width: 150,
    editRender: { name: 'input' }
  },
  {
    field: 'remarks',
    title: '备注',
    minWidth: 150,
    editRender: { name: 'input' }
  },
  {
    title: '操作',
    width: 80,
    fixed: 'right',
    slots: { default: 'action' }
  }
])

// 工具栏配置
const toolbarConfig = ref({
  refresh: true,
  export: true,
  custom: true
})

// 分页配置
const pagerConfig = ref({
  pageSize: 10,
  pageSizes: [10, 20, 50, 100]
})

// 编辑配置
const editConfig = ref({
  trigger: 'dblclick',
  mode: 'cell',
  showStatus: false
})

// 鼠标配置
const mouseConfig = ref({
  selected: true
})

// 键盘配置
const keyboardConfig = ref({
  isEdit: true,
  isArrow: true,
  isEnter: true,
  isTab: true,
  isDel: true,
  isBack: true,
  isEsc: true,
  editMode: 'cell',
  isLastEnterAppendRow: true
})

// 行配置
const rowConfig = reactive({
  drag: true,
  keyField: 'id'
})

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

// 保存和取消方法已移除

// 复选框变化事件
const handleCheckboxChange = ({ checked, row, records }) => {
  console.log('复选框变化:', { checked, row: row.stoneName, totalSelected: records.length })
  selectedRows.value = records
}

// 全选/取消全选事件
const handleCheckboxAll = ({ checked, records }) => {
  console.log('全选状态变化:', { checked, totalSelected: records.length })
  selectedRows.value = records
}

// 添加行
const addRow = () => {
  pushHistory('addRow')
  const newId = generateNewId()
  const newRow = {
    id: newId,
    stoneName: '',
    stoneCode: '',
    length: 0,
    width: 0,
    thickness: 0,
    pieces: 1,
    unit: '片',
    quantity: 1,
    unitPrice: 0,
    amount: 0,
    processing: '',
    remarks: ''
  }
  tableData.value.push(newRow)
  console.log('添加新行:', newRow)
}

// 删除选中行
const deleteSelected = () => {
  if (!hasSelection.value) {
    console.warn('没有选中任何行')
    return
  }

  pushHistory('deleteSelected')
  const selectedIds = selectedRows.value.map(row => row.id)
  tableData.value = tableData.value.filter(row => !selectedIds.includes(row.id))
  selectedRows.value = []
  tableRef.value?.clearCheckboxRow()
  console.log(`已删除 ${selectedIds.length} 行`)
}

// 删除单行
const deleteRow = (row, rowIndex) => {
  pushHistory('deleteRow')
  tableData.value.splice(rowIndex, 1)
  // 清除选中状态，避免引用已删除的行
  selectedRows.value = []
  tableRef.value?.clearCheckboxRow()
  console.log('删除行:', row)
}

// 全选
const selectAll = () => {
  tableRef.value?.setAllCheckboxRow(true)
}

// 清空选择
const clearSelection = () => {
  tableRef.value?.clearCheckboxRow()
}

// 拖拽事件
const rowDragstartEvent = ({ row }) => {
  isDragging.value = true
  console.log('开始拖拽行:', row.stoneName)
}

const rowDragendEvent = ({ row }) => {
  isDragging.value = false
  console.log('结束拖拽行:', row.stoneName)
  pushHistory('dragRow')
}

// 单元格编辑撤销系统
let lastEditOrigin = null

// 编辑事件
const onEditActived = ({ row, column }) => {
  console.log('激活编辑:', row.stoneName, column.field)
  const field = column?.property
  if (!field) return
  if (!lastEditOrigin) {
    const rowIndex = tableData.value.indexOf(row)
    lastEditOrigin = { rowIndex, rowId: row.id, field, oldValue: row[field] }
  }
}

const onEditClosed = ({ row, column }) => {
  console.log('结束编辑:', row.stoneName, column.field)

  // 自动计算金额
  if (column.field === 'quantity' || column.field === 'unitPrice') {
    row.amount = (row.quantity || 0) * (row.unitPrice || 0)
  }

  // 处理撤销系统
  const field = column?.property
  if (!field || !lastEditOrigin) {
    lastEditOrigin = null
    return
  }

  const { rowIndex, rowId, oldValue } = lastEditOrigin
  const newValue = row[field]

  if (oldValue !== newValue) {
    // 基于当前数据克隆一份快照，并把该单元格回填成旧值，得到"变更前"的状态
    const beforeSnapshot = JSON.parse(JSON.stringify(tableData.value))
    let idx = rowIndex
    if (idx < 0 || idx >= beforeSnapshot.length) {
      if (rowId != null) idx = beforeSnapshot.findIndex(r => r.id === rowId)
    }
    if (idx > -1 && beforeSnapshot[idx]) {
      beforeSnapshot[idx][field] = oldValue
      undoStack.value.push(beforeSnapshot)
      if (undoStack.value.length > UNDO_MAX) undoStack.value.shift()
      console.log(`单元格编辑变更: ${field}: ${oldValue} -> ${newValue}`)
    }
  }

  lastEditOrigin = null
}

// 检查是否为可编辑按键
const isEditableKey = (e) => {
  const k = e.key
  // 字母数字、空格、标点、退格删除等
  if (k.length === 1) return true
  return ['Backspace', 'Delete', 'Spacebar', ' '].includes(k)
}

// beforeInput 处理器
const beforeInputHandler = (e) => {
  const sel = tableRef.value?.getSelectedCell?.() || tableRef.value?.getCurrentCell?.()
  if (!sel || lastEditOrigin) return
  const { row, column } = sel
  const field = column?.property
  if (!field) return
  const rowIndex = tableData.value.indexOf(row)
  lastEditOrigin = { rowIndex, rowId: row.id, field, oldValue: row[field] }
}

// 粘贴处理
const handlePaste = (e) => {
  const text = e.clipboardData.getData('text/plain')
  if (!text) return

  e.preventDefault()
  // 在粘贴生效前记录一次快照，支持 Ctrl+Z 回退整次粘贴
  pushHistory('paste')

  const rows = text
    .split(/\r?\n/)
    .filter(r => r.trim() !== '')
    .map(r => r.split('\t'))

  // 获取当前选中单元格
  const cell = tableRef.value?.getSelectedCell?.() || tableRef.value?.getCurrentCell?.()
  if (!cell) {
    // 如果没有选中单元格，就默认追加到最后
    rows.forEach(cols => {
      const newId = generateNewId()
      const quantity = Number(cols[7]) || 1
      const unitPrice = Number(cols[8]) || 0
      tableData.value.push({
        id: newId,
        stoneName: cols[0] || '',
        stoneCode: cols[1] || '',
        length: Number(cols[2]) || 0,
        width: Number(cols[3]) || 0,
        thickness: Number(cols[4]) || 0,
        pieces: Number(cols[5]) || 1,
        unit: cols[6] || '片',
        quantity: quantity,
        unitPrice: unitPrice,
        amount: quantity * unitPrice,
        processing: cols[9] || '',
        remarks: cols[10] || ''
      })
    })
    return
  }

  // 从选中的单元格开始粘贴
  const startRowIndex = tableData.value.indexOf(cell.row)
  const startColIndex = tableRef.value.getTableColumn().fullColumn.indexOf(cell.column)

  rows.forEach((cols, rIndex) => {
    let targetRowIndex = startRowIndex + rIndex
    if (!tableData.value[targetRowIndex]) {
      const newId = generateNewId()
      tableData.value.push({
        id: newId,
        stoneName: '',
        stoneCode: '',
        length: 0,
        width: 0,
        thickness: 0,
        pieces: 1,
        unit: '片',
        quantity: 1,
        unitPrice: 0,
        amount: 0,
        processing: '',
        remarks: ''
      })
    }
    const row = tableData.value[targetRowIndex]
    cols.forEach((val, cIndex) => {
      const col = tableRef.value.getTableColumn().fullColumn[startColIndex + cIndex]
      if (col && col.property) {
        // 数字字段需要类型转换
        if (['length', 'width', 'thickness', 'pieces', 'quantity', 'unitPrice', 'amount'].includes(col.property)) {
          const numVal = Number(val)
          row[col.property] = isNaN(numVal) ? 0 : numVal
        } else {
          row[col.property] = val || ''
        }
      }
    })
    // 粘贴完成后重新计算金额
    row.amount = (Number(row.quantity) || 0) * (Number(row.unitPrice) || 0)
  })
}

// 键盘快捷键处理
const keydownHandler = (e) => {
  // 撤销：Ctrl/Cmd + Z
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault()
    if (e.shiftKey) {
      // Ctrl+Shift+Z 视为重做
      redoLast()
    } else {
      undoLast()
    }
    return
  }

  // 重做：Ctrl/Cmd + Y
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault()
    redoLast()
    return
  }

  // 在"已选中但未进入编辑"的情况下，键盘输入前先记录基线
  // 仅当当前有选中单元格，且按下的是可能导致编辑的按键
  const sel = tableRef.value?.getSelectedCell?.() || tableRef.value?.getCurrentCell?.()
  if (sel && isEditableKey(e)) {
    const { row, column } = sel
    const field = column?.property
    if (field) {
      // 如果当前没有基线，则记录一次；避免重复覆盖
      if (!lastEditOrigin) {
        const rowIndex = tableData.value.indexOf(row)
        lastEditOrigin = { rowIndex, rowId: row.id, field, oldValue: row[field] }
      }
    }
  }
}

// 格式化方法已移除

// 生命周期
onMounted(() => {
  // 初始化表单数据
  orderForm.value.date = getCurrentDate()
  orderForm.value.orderNo = generateOrderNo()

  // 添加事件监听器
  document.addEventListener('paste', handlePaste)
  document.addEventListener('keydown', keydownHandler, true) // 捕获阶段，早于 VXE 处理
  document.addEventListener('beforeinput', beforeInputHandler, true)
})

onBeforeUnmount(() => {
  // 移除事件监听器
  document.removeEventListener('paste', handlePaste)
  document.removeEventListener('keydown', keydownHandler, true)
  document.removeEventListener('beforeinput', beforeInputHandler, true)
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

/* 表格相关样式 */
.operation-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: white;
  border-bottom: 1px solid #e9ecef;
  margin-bottom: 0;
}

.toolbar-left {
  display: flex;
  gap: 12px;
  align-items: center;
}

.toolbar-right {
  display: flex;
  align-items: center;
}

.selection-info {
  font-size: 14px;
  color: #6c757d;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.add-btn {
  background-color: #28a745;
  color: white;
}

.add-btn:hover:not(:disabled) {
  background-color: #218838;
}

.delete-btn {
  background-color: #dc3545;
  color: white;
}

.delete-btn:hover:not(:disabled) {
  background-color: #c82333;
}

.select-btn {
  background-color: #007bff;
  color: white;
}

.select-btn:hover {
  background-color: #0056b3;
}

.clear-btn {
  background-color: #6c757d;
  color: white;
}

.clear-btn:hover {
  background-color: #545b62;
}

.action-buttons {
  display: flex;
  gap: 4px;
  justify-content: center;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn.delete-btn {
  background-color: #dc3545;
  color: white;
}

.action-btn.delete-btn:hover {
  background-color: #c82333;
  transform: scale(1.1);
}

/* VXE Grid 样式覆盖 */
.vxe-grid {
  border-radius: 0 0 8px 8px;
  overflow: hidden;
}

.vxe-grid :deep(.vxe-table) {
  font-size: 14px;
}

.vxe-grid :deep(.vxe-header--column) {
  font-size: 14px;
  font-weight: 600;
  background-color: #f8f9fa;
}

.vxe-grid :deep(.vxe-body--column) {
  font-size: 14px;
}

.vxe-grid :deep(.vxe-table--border-line) {
  border-color: #e9ecef;
}

/* 悬停效果 */
.vxe-grid :deep(.vxe-body--row:hover .vxe-body--column) {
  background-color: #f5f5f5;
}
</style>
