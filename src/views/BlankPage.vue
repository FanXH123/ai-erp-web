<template>
  <div class="grid-container">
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
          <button @click="editRow(row)" class="action-btn edit-btn" title="编辑">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M18.5 2.50023C18.8978 2.10243 19.4374 1.87891 20 1.87891C20.5626 1.87891 21.1022 2.10243 21.5 2.50023C21.8978 2.89804 22.1213 3.43762 22.1213 4.00023C22.1213 4.56284 21.8978 5.10243 21.5 5.50023L12 15.0002L8 16.0002L9 12.0002L18.5 2.50023Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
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
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'

const tableRef = ref()
const isDragging = ref(false)
const tableData = ref([
  { id: 10001, name: '张三', sex: '男', age: 28, role: '开发工程师', address: '北京市朝阳区' },
  { id: 10002, name: '李四', sex: '女', age: 22, role: '设计师', address: '上海市浦东区' },
  { id: 10003, name: '王五', sex: '男', age: 32, role: '产品经理', address: '广州市天河区' },
  { id: 10004, name: '赵六', sex: '女', age: 23, role: '测试工程师', address: '深圳市南山区' },
  { id: 10005, name: '钱七', sex: '男', age: 30, role: '开发工程师', address: '杭州市西湖区' },
  { id: 10006, name: '孙八', sex: '女', age: 25, role: 'UI设计师', address: '成都市武侯区' },
  { id: 10007, name: '周九', sex: '男', age: 29, role: '后端工程师', address: '武汉市洪山区' },
  { id: 10008, name: '吴十', sex: '女', age: 27, role: '前端工程师', address: '西安市雁塔区' }
])

// 生成新的唯一ID（基于现有数据最大值 + 1）
const generateNewId = () => {
  const ids = tableData.value
    .map(r => r.id)
    .filter(id => typeof id === 'number')
  const base = 10000
  const maxId = ids.length ? Math.max(...ids) : base
  return maxId + 1
}

// 撤销/重做栈（Ctrl+Z / Ctrl+Y）
const undoStack = ref([])
const redoStack = ref([])
const UNDO_MAX = 50
const pushHistory = (reason = '') => {
  // 深拷贝数据快照
  const snapshot = JSON.parse(JSON.stringify(tableData.value))
  undoStack.value.push(snapshot)
  if (undoStack.value.length > UNDO_MAX) undoStack.value.shift()
  // 新操作会清空重做栈
  redoStack.value = []
}
const undoLast = () => {
  if (undoStack.value.length === 0) {
    console.warn('没有可撤销的操作')
    return
  }
  // 当前状态入重做栈
  const currentSnapshot = JSON.parse(JSON.stringify(tableData.value))
  redoStack.value.push(currentSnapshot)
  if (redoStack.value.length > UNDO_MAX) redoStack.value.shift()

  // 撤销到上一状态
  const snapshot = undoStack.value.pop()
  tableData.value = snapshot
  // 清空选择，避免引用已不存在的行
  tableRef.value?.clearCheckboxRow()
  console.log('已撤销上一步操作')
}
const redoLast = () => {
  if (redoStack.value.length === 0) {
    console.warn('没有可重做的操作')
    return
  }
  // 当前状态入撤销栈
  const currentSnapshot = JSON.parse(JSON.stringify(tableData.value))
  undoStack.value.push(currentSnapshot)
  if (undoStack.value.length > UNDO_MAX) undoStack.value.shift()

  // 重做到下一状态
  const snapshot = redoStack.value.pop()
  tableData.value = snapshot
  // 清空选择，避免引用已不存在的行
  tableRef.value?.clearCheckboxRow()
  console.log('已重做上一步操作')
}

// 选中状态管理
const selectedRows = ref([])
const selectedCount = computed(() => selectedRows.value.length)
const hasSelection = computed(() => selectedCount.value > 0)

// 列配置（Grid 必须通过 columns 属性定义）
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
    field: 'name',
    title: '姓名',
    width: 120,
    editRender: { name: 'input' },
    dragSort: true
  },
  {
    field: 'sex',
    title: '性别',
    width: 80,
    editRender: { name: 'input' }
  },
  {
    field: 'age',
    title: '年龄',
    width: 80,
    editRender: { name: 'input' }
  },
  {
    field: 'role',
    title: '职位',
    width: 150,
    editRender: { name: 'input' }
  },
  {
    field: 'address',
    title: '地址',
    minWidth: 200,
    editRender: { name: 'input' }
  },
  {
    title: '操作',
    width: 120,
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

// 鼠标配置（必须开启 selected，才能选中单元格）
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

// 复选框变化事件
const handleCheckboxChange = ({ checked, row, records }) => {
  console.log('复选框变化:', { checked, row: row.name, totalSelected: records.length })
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
    name: `新用户${newId - 10000}`,
    sex: '男',
    age: 25,
    role: '新职位',
    address: '新地址'
  }
  tableData.value.push(newRow)
  console.log('添加新行:', newRow)
}

// 删除选中行（无确认，直接删除，可用 Ctrl+Z 撤销）
const deleteSelected = () => {
  if (!hasSelection.value) {
    console.warn('没有选中任何行')
    return
  }

  // 入栈快照，支持撤销
  pushHistory('deleteSelected')

  // 获取选中行的ID
  const selectedIds = selectedRows.value.map(row => row.id)

  // 从数据中移除选中的行
  tableData.value = tableData.value.filter(row => !selectedIds.includes(row.id))

  // 清空选中状态
  selectedRows.value = []
  tableRef.value?.clearCheckboxRow()

  console.log(`已删除 ${selectedIds.length} 行`)
}

// 全选
const selectAll = () => {
  tableRef.value?.setAllCheckboxRow(true)
}

// 清空选择
const clearSelection = () => {
  tableRef.value?.clearCheckboxRow()
  selectedRows.value = []
}

// 拖拽事件（纳入撤销/重做）
const rowDragstartEvent = ({ row }) => {
  if (!isDragging.value) {
    pushHistory('drag')
    isDragging.value = true
  }
  console.log(`拖拽开始: ${row.name}`)
}

const rowDragendEvent = ({ newRow, oldRow, dragPos }) => {
  isDragging.value = false
  console.log(`拖拽完成，被拖拽行：${oldRow?.name ?? ''} 目标行：${newRow?.name ?? ''} 目标位置：${dragPos}`)
}

// 把单元格编辑纳入撤销（仅在值真正变化时入栈）
let lastEditOrigin = null

// 进入编辑时，仅记录原始值与行定位信息（优先 rowIndex，兼容无唯一 id 的场景）
const onEditActived = ({ row, column }) => {
  const field = column?.property
  if (!field) return
  if (!lastEditOrigin) {
    const rowIndex = tableData.value.indexOf(row)
    lastEditOrigin = { rowIndex, rowId: row.id, field, oldValue: row[field] }
  }
}

// 关闭编辑时，如果值有变更，再构造“变更前”的快照并入撤销栈
const onEditClosed = ({ row, column }) => {
  const field = column?.property
  if (!field || !lastEditOrigin) { lastEditOrigin = null; return }

  const { rowIndex, rowId, oldValue } = lastEditOrigin
  const newValue = row[field]

  if (oldValue !== newValue) {
    // 基于当前数据克隆一份快照，并把该单元格回填成旧值，得到“变更前”的状态
    const beforeSnapshot = JSON.parse(JSON.stringify(tableData.value))
    let idx = rowIndex
    // 如果 rowIndex 异常（或行顺序被改变），回退到 id 匹配；再不行就放弃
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

// 编辑单行
const editRow = (row) => {
  console.log('编辑行:', row)
  // 可以在这里实现编辑逻辑，比如打开编辑对话框
  // 或者直接进入编辑模式
  tableRef.value?.setActiveRow(row)
}

// 删除单行（无确认，直接删除，可用 Ctrl+Z 撤销）
const deleteRow = (row, rowIndex) => {
  // 入栈快照，支持撤销
  pushHistory('deleteRow')
  tableData.value.splice(rowIndex, 1)
  console.log('删除行:', row.name)
}

// ---- 自定义粘贴逻辑 ----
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

  // 获取当前选中单元格（选中或当前单元格兜底）
  const cell = tableRef.value?.getSelectedCell?.() || tableRef.value?.getCurrentCell?.()
  if (!cell) {
    // 如果没有选中单元格，就默认追加到最后
    rows.forEach(cols => {
      const newId = generateNewId()
      tableData.value.push({
        id: newId,
        name: cols[0] || '',
        sex: cols[1] || '',
        age: cols[2] || ''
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
      tableData.value.push({ id: newId, name: '', sex: '', age: '' })
    }
    const row = tableData.value[targetRowIndex]
    cols.forEach((val, cIndex) => {
      const col = tableRef.value.getTableColumn().fullColumn[startColIndex + cIndex]
      if (col && col.property) {
        row[col.property] = val
      }
    })
  })
}

const isEditableKey = (e) => {
  const k = e.key
  // 字母数字、空格、标点、退格删除等
  if (k.length === 1) return true
  return ['Backspace', 'Delete', 'Spacebar', ' '].includes(k)
}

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

  // 方案D：在“已选中但未进入编辑”的情况下，键盘输入前先记录基线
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

const beforeInputHandler = (e) => {
  const sel = tableRef.value?.getSelectedCell?.() || tableRef.value?.getCurrentCell?.()
  if (!sel || lastEditOrigin) return
  const { row, column } = sel
  const field = column?.property
  if (!field) return
  const rowIndex = tableData.value.indexOf(row)
  lastEditOrigin = { rowIndex, rowId: row.id, field, oldValue: row[field] }
}

onMounted(() => {
  document.addEventListener('paste', handlePaste)
  document.addEventListener('keydown', keydownHandler, true) // 捕获阶段，早于 VXE 处理
  document.addEventListener('beforeinput', beforeInputHandler, true)
})

onBeforeUnmount(() => {
  document.removeEventListener('paste', handlePaste)
  document.removeEventListener('keydown', keydownHandler, true)
  document.removeEventListener('beforeinput', beforeInputHandler, true)
})
</script>

<style scoped>
.grid-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

/* 操作工具栏样式 */
.operation-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px 16px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
}

.toolbar-left {
  display: flex;
  gap: 8px;
  align-items: center;
}

.toolbar-right {
  display: flex;
  align-items: center;
}

.selection-info {
  font-size: 14px;
  color: #6c757d;
  font-weight: 500;
}

/* 按钮样式 */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.add-btn {
  background-color: #28a745;
  color: white;
}

.add-btn:hover:not(:disabled) {
  background-color: #218838;
  transform: translateY(-1px);
}

.delete-btn {
  background-color: #dc3545;
  color: white;
}

.delete-btn:hover:not(:disabled) {
  background-color: #c82333;
  transform: translateY(-1px);
}

.select-btn {
  background-color: #007bff;
  color: white;
}

.select-btn:hover {
  background-color: #0056b3;
  transform: translateY(-1px);
}

.clear-btn {
  background-color: #6c757d;
  color: white;
}

.clear-btn:hover {
  background-color: #5a6268;
  transform: translateY(-1px);
}

/* 操作按钮组样式 */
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

.edit-btn {
  background-color: #007bff;
  color: white;
}

.edit-btn:hover {
  background-color: #0056b3;
  transform: scale(1.1);
}

.action-btn.delete-btn {
  background-color: #dc3545;
  color: white;
}

.action-btn.delete-btn:hover {
  background-color: #c82333;
  transform: scale(1.1);
}

/* VXE Grid 样式增强 */
::v-deep(.vxe-grid) {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

::v-deep(.vxe-grid .vxe-table--header-wrapper) {
  background-color: #f8f9fa;
}

::v-deep(.vxe-grid .vxe-table--header-wrapper .vxe-header--row .vxe-header--column) {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #495057;
}

::v-deep(.vxe-grid .vxe-table--body-wrapper .vxe-body--row:hover) {
  background-color: #f8f9fa;
}

::v-deep(.vxe-grid .vxe-table--body-wrapper .vxe-body--row.row--edit) {
  background-color: #fff3cd;
}

::v-deep(.vxe-grid .vxe-table--body-wrapper .vxe-body--row.row--checked) {
  background-color: #e3f2fd;
}

::v-deep(.vxe-grid .vxe-checkbox--icon) {
  color: #007bff;
}

::v-deep(.vxe-grid .vxe-checkbox--icon.is--checked) {
  color: #007bff;
}

/* 工具栏样式 */
::v-deep(.vxe-grid .vxe-toolbar) {
  background-color: #fff;
  border-bottom: 1px solid #e9ecef;
  padding: 8px 12px;
}

/* 分页器样式 */
::v-deep(.vxe-grid .vxe-pager) {
  background-color: #fff;
  border-top: 1px solid #e9ecef;
  padding: 12px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .grid-container {
    padding: 10px;
  }

  .operation-toolbar {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }

  .toolbar-left {
    justify-content: center;
    flex-wrap: wrap;
  }

  .toolbar-right {
    justify-content: center;
  }

  .btn {
    flex: 1;
    min-width: 80px;
    justify-content: center;
  }

  .action-buttons {
    gap: 2px;
  }

  .action-btn {
    width: 24px;
    height: 24px;
  }

  :deep(.vxe-grid) {
    font-size: 12px;
  }
}

@media (max-width: 480px) {
  .toolbar-left {
    flex-direction: column;
    gap: 8px;
  }

  .btn {
    width: 100%;
  }

  .selection-info {
    font-size: 12px;
  }
}
</style>
