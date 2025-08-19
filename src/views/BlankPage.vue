<template>
  <div>
    <vxe-table
      border
      height="400"
      show-overflow
      keep-source
      :data="tableData"
      :row-config="rowConfig"
      :mouse-config="mouseConfig"
      :edit-config="editConfig"
      :keyboard-config="keyboardConfig"
      :clipboard-config="clipboardConfig"
      @row-dragstart="rowDragstartEvent"
      @row-dragend="rowDragendEvent"
    >
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="Name" :edit-render="{ name: 'input' }" drag-sort></vxe-column>
      <vxe-column field="sex" title="Sex" :edit-render="{ name: 'input' }"></vxe-column>
      <vxe-column field="age" title="Age" :edit-render="{ name: 'input' }"></vxe-column>
    </vxe-table>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const tableData = ref([
  { id: 10001, name: 'Test1', sex: 'Man', age: 28 },
  { id: 10002, name: 'Test2', sex: 'Women', age: 22 },
  { id: 10003, name: 'Test3', sex: 'Man', age: 32 },
  { id: 10004, name: 'Test4', sex: 'Women', age: 23 }
])

// 编辑配置
const editConfig = ref({
  trigger: 'dblclick',
  mode: 'cell',
  showStatus: false
})

// 鼠标配置（必须开启 selected，才能选中单元格粘贴）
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
  editMode: 'insert',
  isLastEnterAppendRow: true,
  isClipboard: true, // 开启剪贴板功能
  editPaste: true,   // 允许多行粘贴
  isClip: true       // 允许选中状态粘贴（不是编辑模式也能粘贴）
})

// 剪贴板配置（关键！）
const clipboardConfig = ref({
  isCopy: true,
  isCut: true,
  isPaste: true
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
</script>
