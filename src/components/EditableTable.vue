<template>
  <div class="editable-table-container">
    <!-- 工具栏 -->
    <div class="toolbar" v-if="showToolbar">
      <button @click="insertRow" class="btn btn-primary">{{ addRowText }}</button>
      <button @click="removeSelectRow" class="btn btn-danger">{{ deleteRowText }}</button>
      <button @click="saveData" class="btn btn-success" v-if="showSaveButton">{{ saveText }}</button>
      <button @click="clearData" class="btn btn-warning" v-if="showClearButton">{{ clearText }}</button>
      <button @click="undo" :disabled="historyIndex <= 0" class="btn btn-secondary" v-if="enableUndo">撤销 (Ctrl+Z)</button>
      <button @click="redo" :disabled="historyIndex >= history.length - 1" class="btn btn-secondary" v-if="enableUndo">重做 (Ctrl+Y)</button>
      <button @click="loadAndInitDrag" class="btn btn-info" v-if="enableDrag">启用拖拽</button>
    </div>

    <!-- 信息面板 -->
    <div class="table-info" v-if="showInfo">
      <p><strong>使用说明（Excel 风格交互）：</strong></p>
      <ul>
        <li><strong>单击选中单元格，在选中状态下输入字符进入编辑</strong></li>
        <li>使用方向键导航选中不同单元格</li>
        <li>按住鼠标拖拽可选择多个单元格区域</li>
        <li v-if="enableDrag"><strong>拖拽行：直接拖拽任意行来重新排列顺序</strong></li>
        <li>Ctrl+C 复制选中区域</li>
        <li>Ctrl+V 粘贴到选中位置</li>
        <li v-if="enablePaste"><strong>从 Excel 复制粘贴：在 Excel 中选择数据，复制后在此页面任意位置按 Ctrl+V</strong></li>
        <li v-if="enableUndo"><strong>Ctrl+Z 撤销上一次操作</strong></li>
        <li v-if="enableUndo"><strong>Ctrl+Y 或 Ctrl+Shift+Z 重做操作</strong></li>
        <li><strong>F2 键或双击进入编辑模式</strong></li>
        <li><strong>Esc 键退出编辑模式</strong></li>
        <li><strong>Delete 键清空选中单元格内容</strong></li>
        <li>Tab 键移动到下一个单元格</li>
        <li>Enter 键移动到下一行</li>
        <li><strong>在选中状态下直接输入字符自动进入编辑模式</strong></li>
      </ul>
      <p><strong>当前数据行数：</strong>{{ tableData.length }} 
         <span v-if="enableUndo">| <strong>历史记录：</strong>{{ history.length }} 条</span>
         <span v-if="enableDrag">| <strong>拖拽状态：</strong>{{ sortableInstance ? '已启用' : '未启用' }}</span>
      </p>
    </div>

    <!-- 表格 -->
    <vxe-table
      ref="tableRef"
      :border="border"
      :stripe="stripe"
      :height="height"
      :data="tableData"
      :edit-config="editConfig"
      :keyboard-config="keyboardConfig"
      :mouse-config="mouseConfig"
      :area-config="areaConfig"
      :row-config="rowConfig"
      @edit-closed="handleEditClosed"
      v-bind="$attrs"
    >
      <vxe-column type="checkbox" width="60" v-if="showCheckbox"></vxe-column>
      <vxe-column type="seq" width="60" title="序号" v-if="showSeq"></vxe-column>
      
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
      <vxe-column title="操作" width="80" fixed="right" v-if="showRowActions">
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
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'

// Props 定义
const props = defineProps({
  // 表格数据
  data: {
    type: Array,
    default: () => []
  },
  // 列配置
  columns: {
    type: Array,
    required: true
  },
  // 表格配置
  height: {
    type: [Number, String],
    default: 600
  },
  border: {
    type: Boolean,
    default: true
  },
  stripe: {
    type: Boolean,
    default: true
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
  enablePaste: {
    type: Boolean,
    default: true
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
  // 撤销配置
  maxHistorySize: {
    type: Number,
    default: 50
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
      editMode: 'insert',    // 插入模式，不覆盖原有内容
      isLastEnterAppendRow: true  // 当活动单元格处于最后一行时，按回车键自动在表尾新增一行
    })
  }
})

// Emits 定义
const emit = defineEmits(['update:data', 'save', 'row-add', 'row-delete', 'cell-edit', 'drag-end'])

// 响应式数据
const tableData = ref([...props.data])
const tableRef = ref()

// 撤销功能相关
const history = ref([])
const historyIndex = ref(-1)

// 拖拽功能相关
const isSortableLoaded = ref(false)
const sortableInstance = ref(null)

// 表格配置
const editConfig = reactive({
  trigger: 'dblclick',  // 双击进入编辑
  mode: 'cell',
  autoClear: false      // 不自动清空内容
})

// 使用 props 中的键盘配置
const keyboardConfig = computed(() => props.keyboardConfig)

const mouseConfig = reactive({
  selected: true
})

const areaConfig = reactive({
  selectCellByHeader: false
})

const rowConfig = reactive({
  useKey: true,
  keyField: 'id'
})

// 监听数据变化
watch(() => props.data, (newData) => {
  tableData.value = [...newData]
}, { deep: true })

watch(tableData, (newData) => {
  emit('update:data', newData)
}, { deep: true })

// 保存当前状态到历史记录
const saveToHistory = (action = '操作') => {
  if (!props.enableUndo) return
  
  const currentState = JSON.parse(JSON.stringify(tableData.value))
  
  if (historyIndex.value < history.value.length - 1) {
    history.value = history.value.slice(0, historyIndex.value + 1)
  }
  
  history.value.push({
    data: currentState,
    action: action,
    timestamp: new Date().toLocaleTimeString()
  })
  
  if (history.value.length > props.maxHistorySize) {
    history.value.shift()
  } else {
    historyIndex.value++
  }
}

// 撤销操作
const undo = () => {
  if (historyIndex.value > 0) {
    historyIndex.value--
    const previousState = history.value[historyIndex.value]
    tableData.value = JSON.parse(JSON.stringify(previousState.data))
    console.log(`撤销到: ${previousState.action}`)
    return true
  }
  return false
}

// 重做操作
const redo = () => {
  if (historyIndex.value < history.value.length - 1) {
    historyIndex.value++
    const nextState = history.value[historyIndex.value]
    tableData.value = JSON.parse(JSON.stringify(nextState.data))
    console.log(`重做到: ${nextState.action}`)
    return true
  }
  return false
}

// 全局键盘事件处理（撤销重做）
const handleGlobalKeydown = (event) => {
  if (!props.enableUndo) return

  if (event.ctrlKey && event.key === 'z' && !event.shiftKey) {
    event.preventDefault()
    undo()
  } else if ((event.ctrlKey && event.shiftKey && event.key === 'Z') ||
             (event.ctrlKey && event.key === 'y')) {
    event.preventDefault()
    redo()
  }
}

// 加载 Sortable.js CDN
const loadSortableJS = () => {
  return new Promise((resolve, reject) => {
    if (typeof window.Sortable !== 'undefined') {
      isSortableLoaded.value = true
      resolve(window.Sortable)
      return
    }
    
    const script = document.createElement('script')
    const cdnUrls = [
      'https://cdn.jsdelivr.net/npm/sortablejs@1.15.0/Sortable.min.js',
      'https://unpkg.com/sortablejs@1.15.0/Sortable.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.0/Sortable.min.js'
    ]
    
    let currentIndex = 0
    
    const tryLoad = () => {
      if (currentIndex >= cdnUrls.length) {
        reject(new Error('所有 CDN 源都加载失败'))
        return
      }
      
      script.src = cdnUrls[currentIndex]
      
      script.onload = () => {
        isSortableLoaded.value = true
        resolve(window.Sortable)
      }
      
      script.onerror = () => {
        currentIndex++
        tryLoad()
      }
      
      document.head.appendChild(script)
    }
    
    tryLoad()
  })
}

// 初始化行拖拽功能
const initRowDrag = () => {
  if (!props.enableDrag) return
  
  nextTick(() => {
    const selectors = [
      '.vxe-table .vxe-body--wrapper .vxe-table--body tbody',
      '.vxe-table tbody',
      '.vxe-table .vxe-table--body tbody',
      'tbody'
    ]
    
    let tableBody = null
    for (const selector of selectors) {
      tableBody = document.querySelector(selector)
      if (tableBody) break
    }
    
    if (tableBody && typeof window.Sortable !== 'undefined') {
      if (sortableInstance.value) {
        sortableInstance.value.destroy()
      }
      
      try {
        sortableInstance.value = window.Sortable.create(tableBody, {
          animation: 150,
          ghostClass: 'sortable-ghost',
          chosenClass: 'sortable-chosen',
          dragClass: 'sortable-drag',
          onStart: (evt) => {
            console.log('开始拖拽行:', evt.oldIndex)
          },
          onEnd: (evt) => {
            const { oldIndex, newIndex } = evt
            if (oldIndex !== newIndex) {
              saveToHistory('拖拽行前')
              
              const newData = [...tableData.value]
              const [movedRow] = newData.splice(oldIndex, 1)
              newData.splice(newIndex, 0, movedRow)
              
              tableData.value = newData
              emit('drag-end', { oldIndex, newIndex, data: newData })
            }
          }
        })
        
        console.log('行拖拽功能已初始化')
      } catch (error) {
        console.error('初始化拖拽功能失败:', error)
      }
    }
  })
}

// 销毁拖拽功能
const destroyRowDrag = () => {
  if (sortableInstance.value) {
    sortableInstance.value.destroy()
    sortableInstance.value = null
  }
}

// 手动加载并初始化拖拽功能
const loadAndInitDrag = async () => {
  try {
    await loadSortableJS()
    setTimeout(() => {
      initRowDrag()
    }, 100)
  } catch (error) {
    console.error('加载 Sortable.js 失败:', error)
  }
}

// 添加新行
const insertRow = () => {
  saveToHistory('添加行前')

  const newId = tableData.value.length + 1
  const newRow = {}

  // 根据列配置创建新行
  props.columns.forEach(column => {
    newRow[column.field] = column.defaultValue || ''
  })

  // 如果有 id 字段，设置 id
  if (props.columns.some(col => col.field === 'id')) {
    newRow.id = newId.toString()
  }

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

// 处理单元格编辑完成事件
const handleEditClosed = (params) => {
  const { row, column, cellValue } = params
  const oldValue = row[column.field]

  if (oldValue !== cellValue) {
    saveToHistory(`编辑 ${column.title}`)
    emit('cell-edit', { row, column, oldValue, newValue: cellValue })
  }
}





// 处理粘贴事件
const handlePaste = (event) => {
  if (!props.enablePaste) return

  event.preventDefault()

  const clipboardData = event.clipboardData || window.clipboardData
  const pastedData = clipboardData.getData('text')

  if (!pastedData) return

  let parsedData

  if (props.pasteParser) {
    // 使用自定义解析函数
    parsedData = props.pasteParser(pastedData, props.columns)
  } else {
    // 默认解析逻辑
    const rows = pastedData.split('\n').filter(row => row.trim())
    parsedData = rows.map(row => {
      const cells = row.split('\t')
      const rowData = {}

      props.columns.forEach((column, index) => {
        rowData[column.field] = cells[index] || ''
      })

      return rowData
    })
  }

  const validData = parsedData.filter(row =>
    Object.values(row).some(value => value && value.toString().trim())
  )

  if (validData.length > 0) {
    saveToHistory('粘贴数据前')

    validData.forEach(row => {
      const newId = tableData.value.length + 1
      if (props.columns.some(col => col.field === 'id') && !row.id) {
        row.id = newId.toString()
      }
      tableData.value.push(row)
    })
  }
}

// 组件挂载
onMounted(async () => {
  // 保存初始状态
  if (props.enableUndo) {
    saveToHistory('初始状态')
  }

  // 添加全局键盘事件监听（撤销重做）
  if (props.enableUndo) {
    document.addEventListener('keydown', handleGlobalKeydown)
  }

  // 添加粘贴事件监听
  if (props.enablePaste) {
    document.addEventListener('paste', handlePaste)
  }

  // 加载并初始化拖拽功能
  if (props.enableDrag) {
    try {
      await loadSortableJS()
      setTimeout(() => {
        initRowDrag()
      }, 500)
    } catch (error) {
      console.error('无法加载 Sortable.js:', error)
    }
  }
})

// 组件卸载
onUnmounted(() => {
  if (props.enableUndo) {
    document.removeEventListener('keydown', handleGlobalKeydown)
  }
  if (props.enablePaste) {
    document.removeEventListener('paste', handlePaste)
  }
  destroyRowDrag()
})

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
</script>

<style scoped>
.editable-table-container {
  width: 100%;
}

.toolbar {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover {
  background-color: #0056b3;
}

.btn-danger {
  background-color: #dc3545;
  color: white;
}

.btn-danger:hover {
  background-color: #c82333;
}

.btn-success {
  background-color: #28a745;
  color: white;
}

.btn-success:hover {
  background-color: #218838;
}

.btn-warning {
  background-color: #ffc107;
  color: #212529;
}

.btn-warning:hover {
  background-color: #e0a800;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover {
  background-color: #5a6268;
}

.btn-secondary:disabled {
  background-color: #6c757d;
  opacity: 0.5;
  cursor: not-allowed;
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

.table-info {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 20px;
  border-left: 4px solid #007bff;
}

.table-info p {
  margin: 0 0 10px 0;
  font-weight: bold;
  color: #333;
}

.table-info ul {
  margin: 0;
  padding-left: 20px;
}

.table-info li {
  margin-bottom: 5px;
  color: #666;
}

/* Sortable.js 拖拽样式 */
:deep(.vxe-table .sortable-ghost) {
  opacity: 0.4;
  background-color: #e3f2fd !important;
}

:deep(.vxe-table .sortable-chosen) {
  background-color: #f0f8ff !important;
  transform: scale(1.02);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

:deep(.vxe-table .sortable-drag) {
  background-color: #ffffff !important;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  transform: rotate(2deg);
}

:deep(.vxe-table tbody tr) {
  cursor: grab;
}

:deep(.vxe-table tbody tr:active) {
  cursor: grabbing;
}

:deep(.vxe-table tbody) {
  transition: all 0.3s ease;
}

:deep(.vxe-table .vxe-body--column.col--seq) {
  background-color: #fafafa;
  border-right: 1px solid #e0e0e0;
}

/* 选中单元格样式 */
:deep(.vxe-table .vxe-body--selected-cell) {
  background-color: rgba(24, 144, 255, 0.1) !important;
  border: 2px solid #1890ff !important;
}

/* 当前行高亮 */
:deep(.vxe-table .vxe-body--row.row--current) {
  background-color: rgba(24, 144, 255, 0.05);
}

/* 编辑状态样式 */
:deep(.vxe-table .vxe-body--row.row--edit .vxe-body--column.col--edit) {
  background-color: #fff !important;
  border: 2px solid #52c41a !important;
}
</style>
