<!-- 将原来的 EditableTable.vue 内容复制到这里 -->
<template>
  <div class="editable-table-container">
    <!-- 工具栏 -->
    <div class="toolbar" v-if="showToolbar">
      <button @click="insertRow" class="btn btn-primary" v-if="showAddButton">{{ addRowText }}</button>
      <button @click="removeSelectRow" class="btn btn-danger" v-if="showDeleteButton">{{ deleteRowText }}</button>
      <button @click="saveData" class="btn btn-success" v-if="showSaveButton">{{ saveText }}</button>
      <button @click="clearData" class="btn btn-warning" v-if="showClearButton">{{ clearText }}</button>
      <button @click="undo" :disabled="historyIndex <= 0" class="btn btn-secondary" v-if="enableUndo && showUndoButtons">撤销 (Ctrl+Z)</button>
      <button @click="redo" :disabled="historyIndex >= history.length - 1" class="btn btn-secondary" v-if="enableUndo && showUndoButtons">重做 (Ctrl+Y)</button>
      <button @click="loadAndInitDrag" class="btn btn-info" v-if="enableDrag && showDragButton">启用拖拽</button>
    </div>

    <!-- 信息面板 -->
    <div class="info-panel" v-if="showInfo">
      <div class="info-item">
        <span class="info-label">总行数:</span>
        <span class="info-value">{{ tableData.length }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">选中行数:</span>
        <span class="info-value">{{ selectedRows.length }}</span>
      </div>
      <div class="info-item">
        <span class="info-label">历史步数:</span>
        <span class="info-value">{{ historyIndex + 1 }}/{{ history.length }}</span>
      </div>
    </div>

    <!-- 表格 -->
    <div class="table-wrapper">
      <vxe-table
        ref="tableRef"
        :data="tableData"
        :edit-config="editConfig"
        :keyboard-config="keyboardConfig"
        :checkbox-config="{ checkField: 'checked' }"
        :row-config="rowConfig"
        border
        stripe
        resizable
        height="400"
        @edit-closed="handleEditClosed"
        v-bind="$attrs"
      >
        <!-- 复选框列 -->
        <vxe-column type="checkbox" width="60" fixed="left" v-if="showCheckbox"></vxe-column>
        
        <!-- 序号列 -->
        <vxe-column type="seq" width="80" title="序号" v-if="showSeq"></vxe-column>
        
        <!-- 动态列 -->
        <vxe-column 
          v-for="column in columns" 
          :key="column.field"
          :field="column.field"
          :title="column.title"
          :width="column.width"
          :edit-render="column.editRender"
          v-bind="column"
        ></vxe-column>
        
        <!-- 操作列 -->
        <vxe-column title="操作" width="60" fixed="right" v-if="showRowActions">
          <template #default="{ row, rowIndex }">
            <button 
              @click="removeRow(rowIndex)" 
              class="btn-delete"
              :title="deleteRowText"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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

    <!-- 使用说明 -->
    <div class="usage-info" v-if="showInfo">
      <h4>使用说明：</h4>
      <ul>
        <li><strong>编辑：</strong>单击单元格进入编辑模式，按 Enter 或点击其他地方完成编辑</li>
        <li><strong>导航：</strong>使用方向键在单元格间导航</li>
        <li><strong>添加行：</strong>点击"添加行"按钮或在最后一行按 Tab 键</li>
        <li><strong>删除行：</strong>选中行后点击"删除选中"按钮</li>
        <li><strong>撤销/重做：</strong>使用 Ctrl+Z/Ctrl+Y 或点击对应按钮</li>
        <li><strong>拖拽排序：</strong>点击"启用拖拽"后可拖拽行进行排序</li>
        <li><strong>复制粘贴：</strong>支持从 Excel 复制数据并粘贴到表格</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'
import Sortable from 'sortablejs'

// Props 定义
const props = defineProps({
  // 数据相关
  data: {
    type: Array,
    default: () => []
  },
  columns: {
    type: Array,
    default: () => []
  },
  
  // 功能开关
  enableUndo: {
    type: Boolean,
    default: true
  },
  enableDrag: {
    type: Boolean,
    default: true
  },
  
  // 文本配置
  addRowText: {
    type: String,
    default: '添加行'
  },
  deleteRowText: {
    type: String,
    default: '删除选中'
  },
  saveText: {
    type: String,
    default: '保存数据'
  },
  clearText: {
    type: String,
    default: '清空数据'
  },
  
  // 显示控制
  showToolbar: {
    type: Boolean,
    default: true
  },
  showInfo: {
    type: Boolean,
    default: true
  },
  showCheckbox: {
    type: Boolean,
    default: true
  },
  showSeq: {
    type: Boolean,
    default: true
  },
  showSaveButton: {
    type: Boolean,
    default: true
  },
  showClearButton: {
    type: Boolean,
    default: true
  },
  showRowActions: {
    type: Boolean,
    default: true
  },
  showAddButton: {
    type: Boolean,
    default: true
  },
  showDeleteButton: {
    type: Boolean,
    default: true
  },
  showUndoButtons: {
    type: Boolean,
    default: true
  },
  showDragButton: {
    type: Boolean,
    default: true
  },
  
  // 粘贴数据解析函数
  pasteParser: {
    type: Function,
    default: null
  },
  // 键盘配置
  keyboardConfig: {
    type: Object,
    default: () => ({
      isArrow: true,        // 方向键导航
      isDel: true,          // Delete 键删除内容
      isEnter: true,        // Enter 键导航
      isTab: true,          // Tab 键导航
      isEdit: true,         // 启用键盘编辑
      isCut: true,          // 剪切
      isCopy: true,         // 复制
      isPaste: true,        // 粘贴
      isEsc: true,          // Esc 键退出编辑
      editMode: 'insert',   // 插入模式，不覆盖原有内容
      isLastEnterAppendRow: true  // 当活动单元格处于最后一行时，按回车键自动在表尾新增一行
    })
  }
})

// Emits 定义
const emit = defineEmits(['update:data', 'save', 'row-add', 'row-delete', 'cell-edit', 'drag-end'])

// 响应式数据
const tableRef = ref()
const tableData = ref([])
const selectedRows = ref([])
const history = ref([])
const historyIndex = ref(-1)
const sortableInstance = ref(null)

// 表格配置
const editConfig = reactive({
  trigger: 'dblclick',  // 双击进入编辑
  mode: 'cell',
  autoClear: false      // 不自动清空内容
})

// 使用 props 中的键盘配置
const keyboardConfig = computed(() => props.keyboardConfig)

const rowConfig = reactive({
  isHover: true,
  isCurrent: true
})

// 监听数据变化
watch(() => props.data, (newData) => {
  tableData.value = [...newData]
}, { immediate: true, deep: true })

watch(tableData, (newData) => {
  emit('update:data', newData)
}, { deep: true })

// 历史记录管理
const saveToHistory = (action = '操作') => {
  if (!props.enableUndo) return
  
  // 移除当前位置之后的历史记录
  history.value = history.value.slice(0, historyIndex.value + 1)
  
  // 添加新的历史记录
  history.value.push({
    data: JSON.parse(JSON.stringify(tableData.value)),
    action,
    timestamp: Date.now()
  })
  
  historyIndex.value = history.value.length - 1
  
  // 限制历史记录数量
  if (history.value.length > 50) {
    history.value.shift()
    historyIndex.value--
  }
}

// 撤销操作
const undo = () => {
  if (historyIndex.value > 0) {
    historyIndex.value--
    tableData.value = JSON.parse(JSON.stringify(history.value[historyIndex.value].data))
  }
}

// 重做操作
const redo = () => {
  if (historyIndex.value < history.value.length - 1) {
    historyIndex.value++
    tableData.value = JSON.parse(JSON.stringify(history.value[historyIndex.value].data))
  }
}

// 添加行
const insertRow = () => {
  const newRow = {}
  props.columns.forEach(col => {
    newRow[col.field] = ''
  })
  newRow.id = Date.now()
  
  saveToHistory('添加行前')
  tableData.value.push(newRow)
  emit('row-add', newRow)
}

// 删除选中行
const removeSelectRow = () => {
  if (tableRef.value) {
    const selectRecords = tableRef.value.getCheckboxRecords()
    if (selectRecords.length) {
      saveToHistory('删除行前')

      selectRecords.forEach(record => {
        const index = tableData.value.findIndex(item => item.id === record.id)
        if (index > -1) {
          tableData.value.splice(index, 1)
        }
      })

      emit('row-delete', selectRecords)
    } else {
      alert('请先选择要删除的行')
    }
  }
}

// 删除指定行
const removeRow = (rowIndex) => {
  if (rowIndex >= 0 && rowIndex < tableData.value.length) {
    saveToHistory('删除行前')
    
    const removedRow = tableData.value[rowIndex]
    tableData.value.splice(rowIndex, 1)
    
    emit('row-delete', [removedRow])
  }
}

// 处理单元格编辑完成事件
const handleEditClosed = (params) => {
  const { row, column, cellValue } = params
  const oldValue = row[column.field]

  if (oldValue !== cellValue) {
    saveToHistory(`编辑 ${column.title}`)
    emit('cell-edit', { row, column, oldValue, newValue: cellValue })
  }
}

// 保存数据
const saveData = () => {
  emit('save', tableData.value)
}

// 清空数据
const clearData = () => {
  if (confirm('确定要清空所有数据吗？')) {
    saveToHistory('清空数据前')
    tableData.value = []
  }
}

// 拖拽功能
const loadAndInitDrag = () => {
  if (!props.enableDrag) return
  
  nextTick(() => {
    const tbody = tableRef.value.$el.querySelector('.vxe-table--body tbody')
    if (tbody && !sortableInstance.value) {
      sortableInstance.value = Sortable.create(tbody, {
        handle: '.vxe-body--row',
        animation: 150,
        onEnd: (evt) => {
          const { oldIndex, newIndex } = evt
          if (oldIndex !== newIndex) {
            saveToHistory('拖拽排序前')
            const movedItem = tableData.value.splice(oldIndex, 1)[0]
            tableData.value.splice(newIndex, 0, movedItem)
            emit('drag-end', { oldIndex, newIndex, data: tableData.value })
          }
        }
      })
    }
  })
}

// 键盘事件处理
const handleKeydown = (event) => {
  if (event.ctrlKey && event.key === 'z') {
    event.preventDefault()
    undo()
  } else if (event.ctrlKey && event.key === 'y') {
    event.preventDefault()
    redo()
  }
}

// 暴露方法给父组件
defineExpose({
  undo,
  redo,
  insertRow,
  removeSelectRow,
  removeRow,
  saveData,
  clearData,
  loadAndInitDrag,
  getTableData: () => tableData.value,
  setTableData: (data) => { tableData.value = data }
})

// 生命周期
onMounted(() => {
  // 初始化历史记录
  if (props.enableUndo) {
    saveToHistory('初始化')
  }
  
  // 绑定键盘事件
  document.addEventListener('keydown', handleKeydown)
  
  // 自动启用拖拽
  if (props.enableDrag) {
    loadAndInitDrag()
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  if (sortableInstance.value) {
    sortableInstance.value.destroy()
  }
})
</script>

<style scoped>
.editable-table-container {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

/* 工具栏样式 */
.toolbar {
  padding: 16px;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0056b3;
}

.btn-danger {
  background-color: #dc3545;
  color: white;
}

.btn-danger:hover:not(:disabled) {
  background-color: #c82333;
}

.btn-success {
  background-color: #28a745;
  color: white;
}

.btn-success:hover:not(:disabled) {
  background-color: #218838;
}

.btn-warning {
  background-color: #ffc107;
  color: #212529;
}

.btn-warning:hover:not(:disabled) {
  background-color: #e0a800;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background-color: #545b62;
}

.btn-info {
  background-color: #17a2b8;
  color: white;
}

.btn-info:hover {
  background-color: #138496;
}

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

/* 信息面板样式 */
.info-panel {
  padding: 12px 16px;
  background-color: #e9ecef;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  gap: 24px;
  font-size: 14px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.info-label {
  color: #6c757d;
  font-weight: 500;
}

.info-value {
  color: #495057;
  font-weight: 600;
}

/* 表格容器样式 */
.table-wrapper {
  padding: 16px;
}

/* 使用说明样式 */
.usage-info {
  padding: 16px;
  background-color: #f8f9fa;
  border-top: 1px solid #e9ecef;
  font-size: 14px;
}

.usage-info h4 {
  margin: 0 0 12px 0;
  color: #495057;
  font-size: 16px;
}

.usage-info ul {
  margin: 0;
  padding-left: 20px;
  color: #6c757d;
}

.usage-info li {
  margin-bottom: 8px;
  line-height: 1.5;
}

.usage-info strong {
  color: #495057;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .toolbar {
    padding: 12px;
  }
  
  .btn {
    padding: 6px 12px;
    font-size: 13px;
  }
  
  .info-panel {
    flex-direction: column;
    gap: 8px;
  }
  
  .table-wrapper {
    padding: 12px;
  }
  
  .usage-info {
    padding: 12px;
  }
}

/* 滚动条样式 */
.table-wrapper::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.table-wrapper::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.table-wrapper::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

.table-wrapper::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
