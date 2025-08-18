# EditableTable 组件使用指南

## 📦 组件文件结构

```
src/components/
├── EditableTable.vue     # 主组件文件
└── README.md            # 组件文档
```

## 🚀 快速开始

### 1. 复制组件文件

将 `EditableTable.vue` 复制到你的项目中：

```bash
# 复制到你的组件目录
cp src/components/EditableTable.vue /your-project/src/components/
```

### 2. 在项目中使用

```vue
<template>
  <EditableTable
    v-model:data="tableData"
    :columns="columns"
    @save="handleSave"
  />
</template>

<script setup>
import EditableTable from './components/EditableTable.vue'
import { ref } from 'vue'

const tableData = ref([
  { id: '1', name: '张三', age: '25', email: 'zhangsan@example.com' }
])

const columns = [
  { field: 'id', title: 'ID', width: 80, editRender: { name: 'input' } },
  { field: 'name', title: '姓名', width: 120, editRender: { name: 'input' } },
  { field: 'age', title: '年龄', width: 100, editRender: { name: 'input' } },
  { field: 'email', title: '邮箱', width: 200, editRender: { name: 'input' } }
]

const handleSave = (data) => {
  console.log('保存数据:', data)
}
</script>
```

## 🔧 配置选项

### 基础配置

```vue
<EditableTable
  v-model:data="tableData"
  :columns="columns"
  :height="600"
  :border="true"
  :stripe="true"
/>
```

### 功能开关

```vue
<EditableTable
  v-model:data="tableData"
  :columns="columns"
  :enable-undo="true"      <!-- 撤销/重做功能 -->
  :enable-drag="true"      <!-- 行拖拽功能 -->
  :enable-paste="true"     <!-- 粘贴功能 -->
/>
```

### 显示控制

```vue
<EditableTable
  v-model:data="tableData"
  :columns="columns"
  :show-toolbar="true"     <!-- 工具栏 -->
  :show-info="true"        <!-- 信息面板 -->
  :show-checkbox="true"    <!-- 复选框列 -->
  :show-seq="true"         <!-- 序号列 -->
  :show-save-button="true" <!-- 保存按钮 -->
  :show-clear-button="true" <!-- 清空按钮 -->
  :show-row-actions="true" <!-- 行操作列（删除图标） -->
/>
```

### 自定义文本

```vue
<EditableTable
  v-model:data="tableData"
  :columns="columns"
  add-row-text="新增记录"
  delete-row-text="删除记录"
  save-text="保存记录"
  clear-text="清空记录"
/>
```

## 📋 列配置详解

### 基础列配置

```javascript
const columns = [
  {
    field: 'name',           // 字段名（必填）
    title: '姓名',           // 列标题（必填）
    width: 120,             // 列宽度
    editRender: {           // 编辑器配置
      name: 'input'         // 编辑器类型
    },
    defaultValue: ''        // 新增行时的默认值
  }
]
```

### 不同编辑器类型

```javascript
// 文本输入框
{ field: 'name', title: '姓名', editRender: { name: 'input' } }

// 数字输入框
{ field: 'age', title: '年龄', editRender: { name: 'input', attrs: { type: 'number' } } }

// 下拉选择器
{
  field: 'status',
  title: '状态',
  editRender: {
    name: 'select',
    options: [
      { label: '进行中', value: 'progress' },
      { label: '已完成', value: 'completed' }
    ]
  }
}

// 多行文本框
{ field: 'description', title: '描述', editRender: { name: 'textarea' } }
```

## 🎯 事件处理

### 数据变化事件

```vue
<EditableTable
  v-model:data="tableData"
  :columns="columns"
  @save="handleSave"
  @row-add="handleRowAdd"
  @row-delete="handleRowDelete"
  @cell-edit="handleCellEdit"
  @drag-end="handleDragEnd"
/>

<script setup>
const handleSave = (data) => {
  // 保存数据到服务器
  console.log('保存数据:', data)
}

const handleRowAdd = (row) => {
  // 行添加后的处理
  console.log('新增行:', row)
}

const handleRowDelete = (rows) => {
  // 行删除后的处理
  console.log('删除的行:', rows)
}

const handleCellEdit = ({ row, column, oldValue, newValue }) => {
  // 单元格编辑后的处理
  console.log('单元格编辑:', { row, column, oldValue, newValue })
}

const handleDragEnd = ({ oldIndex, newIndex, data }) => {
  // 拖拽完成后的处理
  console.log('拖拽完成:', { oldIndex, newIndex, data })
}
</script>
```

## 🔄 方法调用

### 通过 ref 调用方法

```vue
<template>
  <div>
    <button @click="addRow">添加行</button>
    <button @click="undoAction">撤销</button>
    <button @click="redoAction">重做</button>
    
    <EditableTable
      ref="tableRef"
      v-model:data="tableData"
      :columns="columns"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tableRef = ref()

const addRow = () => {
  tableRef.value.insertRow()
}

const undoAction = () => {
  tableRef.value.undo()
}

const redoAction = () => {
  tableRef.value.redo()
}

// 获取表格数据
const getData = () => {
  const data = tableRef.value.getTableData()
  console.log('当前数据:', data)
}

// 设置表格数据
const setData = (newData) => {
  tableRef.value.setTableData(newData)
}
</script>
```

## 🎨 自定义样式

### 覆盖组件样式

```vue
<style>
/* 自定义工具栏样式 */
.editable-table-container .toolbar {
  background-color: #f8f9fa;
  padding: 15px;
  border-radius: 8px;
}

/* 自定义按钮样式 */
.editable-table-container .btn-primary {
  background-color: #28a745;
}

/* 自定义表格样式 */
.editable-table-container .vxe-table {
  border-radius: 8px;
  overflow: hidden;
}
</style>
```

## 📝 自定义粘贴解析

```javascript
// 自定义粘贴解析函数
const customPasteParser = (pastedData, columns) => {
  const rows = pastedData.split('\n').filter(row => row.trim())
  
  return rows.map(row => {
    const cells = row.split('\t')
    
    // 根据你的数据格式进行解析
    return {
      id: cells[0] || '',
      name: cells[1] || '',
      age: cells[2] || '',
      email: cells[3] || '',
      // 可以添加数据验证和转换
      salary: parseFloat(cells[4]) || 0
    }
  })
}
```

## 🚨 注意事项

1. **依赖要求**：
   - Vue 3
   - vxe-table 4.x
   - 网络连接（用于加载 Sortable.js）

2. **性能考虑**：
   - 大量数据时建议关闭撤销功能或减少 `maxHistorySize`
   - 拖拽功能在移动端可能体验不佳

3. **数据格式**：
   - 建议为每行数据提供唯一的 `id` 字段
   - 所有字段值建议使用字符串格式

4. **浏览器兼容性**：
   - 支持现代浏览器
   - IE 不支持

## 🔗 相关链接

- [vxe-table 官方文档](https://vxetable.cn/)
- [Sortable.js 官方文档](https://sortablejs.github.io/Sortable/)
- [Vue 3 官方文档](https://vuejs.org/)

## 📝 完整示例

查看 `src/App.vue` 文件获取完整的使用示例，包含：

- **完整功能演示**：展示所有功能的综合使用
- **产品管理示例**：实际业务场景的应用
- **简化版示例**：最小化配置的使用方式
- **自定义配置示例**：个性化配置的演示

## 📞 技术支持

如果在使用过程中遇到问题，请：

1. 查看浏览器控制台的错误信息
2. 确认 vxe-table 是否正确安装和配置
3. 检查网络连接（拖拽功能需要）
4. 参考 `App.vue` 中的示例代码进行对比
