# EditableTable 可复用表格组件

一个基于 vxe-table 的功能丰富的可编辑表格组件，支持撤销/重做、行拖拽、Excel 复制粘贴等功能。

## 功能特性

- ✅ **可编辑单元格** - Excel 风格交互：单击选中，直接输入字符即可编辑
- ✅ **撤销/重做** - 支持 Ctrl+Z/Ctrl+Y 操作
- ✅ **行拖拽排序** - 基于 Sortable.js 的拖拽功能
- ✅ **Excel 复制粘贴** - 支持从 Excel 批量导入数据
- ✅ **添加/删除行** - 工具栏操作 + 每行删除图标
- ✅ **键盘导航** - 方向键、Tab、Enter 导航
- ✅ **数据验证** - 支持自定义验证规则
- ✅ **高度可配置** - 丰富的配置选项

## 基础用法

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

## Props 配置

### 数据配置
| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| data | Array | [] | 表格数据 |
| columns | Array | - | 列配置（必填） |

### 表格配置
| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| height | Number/String | 600 | 表格高度 |
| border | Boolean | true | 是否显示边框 |
| stripe | Boolean | true | 是否显示斑马纹 |

### 功能开关
| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| enableUndo | Boolean | true | 启用撤销/重做功能 |
| enableDrag | Boolean | true | 启用行拖拽功能 |
| enablePaste | Boolean | true | 启用粘贴功能 |

### 显示控制
| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| showToolbar | Boolean | true | 显示工具栏 |
| showInfo | Boolean | true | 显示信息面板 |
| showCheckbox | Boolean | true | 显示复选框列 |
| showSeq | Boolean | true | 显示序号列 |
| showSaveButton | Boolean | true | 显示保存按钮 |
| showClearButton | Boolean | true | 显示清空按钮 |
| showRowActions | Boolean | true | 显示行操作列（删除图标） |

### 文本配置
| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| addRowText | String | '添加行' | 添加行按钮文本 |
| deleteRowText | String | '删除选中' | 删除行按钮文本 |
| saveText | String | '保存数据' | 保存按钮文本 |
| clearText | String | '清空数据' | 清空按钮文本 |

### 高级配置
| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| maxHistorySize | Number | 50 | 最大历史记录数 |
| pasteParser | Function | null | 自定义粘贴解析函数 |

## Events 事件

| 事件名 | 参数 | 说明 |
|--------|------|------|
| update:data | data | 数据更新时触发 |
| save | data | 点击保存按钮时触发 |
| row-add | row | 添加行时触发 |
| row-delete | rows | 删除行时触发 |
| cell-edit | {row, column, oldValue, newValue} | 单元格编辑时触发 |
| drag-end | {oldIndex, newIndex, data} | 拖拽结束时触发 |

## 列配置 (columns)

```javascript
const columns = [
  {
    field: 'name',           // 字段名
    title: '姓名',           // 列标题
    width: 120,             // 列宽度
    editRender: {           // 编辑器配置
      name: 'input'         // 编辑器类型
    },
    defaultValue: ''        // 新增行时的默认值
  }
]
```

### 编辑器类型
- `input` - 文本输入框
- `select` - 下拉选择器
- `textarea` - 多行文本框
- 更多类型请参考 vxe-table 文档

## 方法 (Methods)

通过 ref 可以调用以下方法：

```javascript
const tableRef = ref()

// 撤销操作
tableRef.value.undo()

// 重做操作
tableRef.value.redo()

// 添加行
tableRef.value.insertRow()

// 删除选中行
tableRef.value.removeSelectRow()

// 删除指定行
tableRef.value.removeRow(rowIndex)

// 保存数据
tableRef.value.saveData()

// 清空数据
tableRef.value.clearData()

// 获取表格数据
const data = tableRef.value.getTableData()

// 设置表格数据
tableRef.value.setTableData(newData)
```

## 自定义粘贴解析

```javascript
const customPasteParser = (pastedData, columns) => {
  const rows = pastedData.split('\n').filter(row => row.trim())
  return rows.map(row => {
    const cells = row.split('\t')
    return {
      id: cells[0] || '',
      name: cells[1] || '',
      age: cells[2] || '',
      email: cells[3] || ''
    }
  })
}
```

## 删除功能详解

### 两种删除方式

1. **批量删除**：通过工具栏的"删除选中"按钮
   - 需要先勾选要删除的行
   - 可以同时删除多行
   - 适合批量操作

2. **单行删除**：通过每行的删除图标
   - 点击行右侧的垃圾桶图标
   - 立即删除对应行
   - 操作更直观便捷

### 删除功能特性

- ✅ **撤销支持**：所有删除操作都支持 Ctrl+Z 撤销
- ✅ **事件触发**：删除时触发 `row-delete` 事件
- ✅ **历史记录**：删除操作会保存到历史记录中
- ✅ **可控制显示**：通过 `showRowActions` 控制是否显示删除图标

### 使用示例

```vue
<template>
  <EditableTable
    v-model:data="tableData"
    :columns="columns"
    :show-row-actions="true"
    @row-delete="handleRowDelete"
  />
</template>

<script setup>
const handleRowDelete = (deletedRows) => {
  console.log('删除的行:', deletedRows)
  // 可以在这里处理删除后的逻辑，如发送删除请求到服务器
}
</script>
```

## 完整示例

参考 `App.vue` 文件查看完整的使用示例，其中包含多个不同配置的表格演示。

## 依赖

- Vue 3
- vxe-table
- sortablejs (自动从 CDN 加载)

## 注意事项

1. 确保已正确安装和配置 vxe-table
2. 拖拽功能需要网络连接来加载 Sortable.js
3. 撤销功能会占用内存，可通过 maxHistorySize 控制
4. 建议为数据行提供唯一的 id 字段
