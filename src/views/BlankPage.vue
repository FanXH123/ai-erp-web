<template>
  <div>
    <vxe-table
      ref="tableRef"
      border
      height="400"
      show-overflow
      keep-source
      :data="tableData"
      :row-config="rowConfig"
      :mouse-config="mouseConfig"
      :edit-config="editConfig"
      :keyboard-config="keyboardConfig"
    >
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="Name" :edit-render="{ name: 'input' }" drag-sort></vxe-column>
      <vxe-column field="sex" title="Sex" :edit-render="{ name: 'input' }"></vxe-column>
      <vxe-column field="age" title="Age" :edit-render="{ name: 'input' }"></vxe-column>
    </vxe-table>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'

const tableRef = ref()
const tableData = ref([
  { id: 10001, name: 'Test1', sex: 'Man', age: 28 },
  { id: 10002, name: 'Test2', sex: 'Women', age: 22 },
  { id: 10003, name: 'Test3', sex: 'Man', age: 32 },
  { id: 10004, name: 'Test4', sex: 'Women', age: 23 }
])

let rowId = 10005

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

// 键盘配置（保留表格的键盘导航与编辑功能）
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

// 行拖拽配置
const rowConfig = reactive({
  drag: true
})

// 拖拽事件
const rowDragstartEvent = ({ row }) => {
  console.log(`拖拽开始 ${row.name}`)
}
const rowDragendEvent = ({ newRow, oldRow, dragPos }) => {
  console.log(`拖拽完成，被拖拽行：${oldRow.name} 目标行：${newRow.name} 目标位置：${dragPos}`)
}

// ---- 自定义粘贴逻辑 ----
const handlePaste = (e) => {
  const text = e.clipboardData.getData('text/plain')
  if (!text) return

  e.preventDefault()

  const rows = text
    .split(/\r?\n/)
    .filter(r => r.trim() !== '')
    .map(r => r.split('\t'))

  // 获取当前选中单元格
  const cell = tableRef.value?.getSelectedCell()
  if (!cell) {
    // 如果没有选中单元格，就默认追加到最后
    rows.forEach(cols => {
      tableData.value.push({
        id: rowId++,
        name: cols[0] || '',
        sex: cols[1] || '',
        age: cols[2] || ''
      })
    })
    return
  }

  // 从选中的单元格开始粘贴
  const startRowIndex = tableData.value.indexOf(cell.row)
  const startColIndex = tableRef.value.getColumns().indexOf(cell.column)

  rows.forEach((cols, rIndex) => {
    let targetRowIndex = startRowIndex + rIndex
    if (!tableData.value[targetRowIndex]) {
      tableData.value.push({ id: rowId++, name: '', sex: '', age: '' })
    }
    const row = tableData.value[targetRowIndex]
    cols.forEach((val, cIndex) => {
      const col = tableRef.value.getColumns()[startColIndex + cIndex]
      if (col && col.property) {
        row[col.property] = val
      }
    })
  })
}

onMounted(() => {
  document.addEventListener('paste', handlePaste)
})
onBeforeUnmount(() => {
  document.removeEventListener('paste', handlePaste)
})
</script>
