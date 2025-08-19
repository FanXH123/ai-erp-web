<template>
  <div class="app-container">
    <h1>Excel 风格可编辑表格</h1>
    
    <div class="tabs">
      <button 
        v-for="tab in tabs" 
        :key="tab.key"
        @click="activeTab = tab.key"
        :class="['tab-button', { active: activeTab === tab.key }]"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- 原始完整功能演示 -->
    <div v-if="activeTab === 'original'" class="tab-content">
      <h2>原始完整功能演示</h2>
      <EditableTable
        v-model:data="originalData"
        :columns="originalColumns"
        @save="handleSave"
        @row-add="handleRowAdd"
        @row-delete="handleRowDelete"
        @cell-edit="handleCellEdit"
        @drag-end="handleDragEnd"
      />
    </div>

    <!-- 产品管理示例 -->
    <div v-if="activeTab === 'product'" class="tab-content">
      <h2>产品管理示例</h2>
      <EditableTable
        v-model:data="productData"
        :columns="productColumns"
        add-row-text="新增产品"
        delete-row-text="删除产品"
        save-text="保存产品"
        :paste-parser="productPasteParser"
        @save="handleProductSave"
      />
    </div>

    <!-- 简化版示例 -->
    <div v-if="activeTab === 'simple'" class="tab-content">
      <h2>简化版示例</h2>
      <EditableTable
        v-model:data="simpleData"
        :columns="simpleColumns"
        :show-toolbar="false"
        :show-info="false"
        :show-checkbox="false"
        :show-seq="false"
        :enable-undo="false"
        :enable-drag="false"
        :enable-paste="false"
        :height="300"
      />
    </div>

    <!-- 自定义配置示例 -->
    <div v-if="activeTab === 'custom'" class="tab-content">
      <h2>自定义配置示例</h2>
      <EditableTable
        v-model:data="customData"
        :columns="customColumns"
        :height="400"
        :enable-drag="false"
        :show-clear-button="false"
        add-row-text="添加记录"
        delete-row-text="移除记录"
        @save="handleCustomSave"
      />
    </div>

    <!-- 使用说明 -->
    <div v-if="activeTab === 'docs'" class="tab-content">
      <div class="docs-content">
        <h2>使用说明</h2>
        
        <h3>基础用法</h3>
        <pre><code>&lt;EditableTable
  v-model:data="tableData"
  :columns="columns"
  @save="handleSave"
/&gt;</code></pre>

        <h3>主要 Props</h3>
        <ul>
          <li><strong>data</strong>: 表格数据数组</li>
          <li><strong>columns</strong>: 列配置数组</li>
          <li><strong>enableUndo</strong>: 是否启用撤销功能</li>
          <li><strong>enableDrag</strong>: 是否启用拖拽功能</li>
          <li><strong>enablePaste</strong>: 是否启用粘贴功能</li>
          <li><strong>showToolbar</strong>: 是否显示工具栏</li>
          <li><strong>showInfo</strong>: 是否显示信息面板</li>
        </ul>

        <h3>Excel 风格交互</h3>
        <ul>
          <li><strong>单击</strong>: 选中单元格</li>
          <li><strong>直接输入字符</strong>: 在选中状态下自动进入编辑模式</li>
          <li><strong>F2 键</strong>: 进入编辑模式</li>
          <li><strong>Esc 键</strong>: 退出编辑模式</li>
          <li><strong>Delete 键</strong>: 清空选中单元格内容</li>
          <li><strong>方向键</strong>: 导航选中单元格</li>
          <li><strong>Enter/Tab</strong>: 确认编辑并移动到下一个单元格</li>
        </ul>

        <h3>主要事件</h3>
        <ul>
          <li><strong>@save</strong>: 保存数据时触发</li>
          <li><strong>@row-add</strong>: 添加行时触发</li>
          <li><strong>@row-delete</strong>: 删除行时触发</li>
          <li><strong>@cell-edit</strong>: 单元格编辑时触发</li>
          <li><strong>@drag-end</strong>: 拖拽结束时触发</li>
        </ul>

        <h3>列配置示例</h3>
        <pre><code>const columns = [
  {
    field: 'name',
    title: '姓名',
    width: 120,
    editRender: { name: 'input' },
    defaultValue: ''
  }
]</code></pre>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import EditableTable from './components/Table/EditableTable.vue'

// 标签页配置
const activeTab = ref('original')
const tabs = [
  { key: 'original', label: '完整功能' },
  { key: 'product', label: '产品管理' },
  { key: 'simple', label: '简化版' },
  { key: 'custom', label: '自定义配置' },
  { key: 'docs', label: '使用说明' }
]

// 原始数据
const originalData = ref([
  {
    specificName: '事件名称1',
    number: '001',
    event: 'Event1',
    dataMm: '10',
    degreeMm: '5',
    count: '3',
    incident: '事件',
    phenomenon: '现象',
    theme: '主题',
    timing: '2024-01-01',
    participant: '参与者',
    object: '对象',
    other: '其他信息'
  },
  {
    specificName: '事件名称2',
    number: '002',
    event: 'Event2',
    dataMm: '15',
    degreeMm: '8',
    count: '5',
    incident: '事件',
    phenomenon: '现象',
    theme: '主题',
    timing: '2024-01-02',
    participant: '参与者',
    object: '对象',
    other: '其他信息'
  },
  {
    specificName: '事件名称3',
    number: '003',
    event: 'Event3',
    dataMm: '20',
    degreeMm: '12',
    count: '7',
    incident: '事件',
    phenomenon: '现象',
    theme: '主题',
    timing: '2024-01-03',
    participant: '参与者',
    object: '对象',
    other: '其他信息'
  },
  {
    specificName: '事件名称4',
    number: '004',
    event: 'Event4',
    dataMm: '25',
    degreeMm: '15',
    count: '9',
    incident: '事件',
    phenomenon: '现象',
    theme: '主题',
    timing: '2024-01-04',
    participant: '参与者',
    object: '对象',
    other: '其他信息'
  }
])

const originalColumns = [
  { field: 'specificName', title: '专有名称', width: 120, editRender: { name: 'input' } },
  { field: 'number', title: '编号', width: 80, editRender: { name: 'input' } },
  { field: 'event', title: 'Event', width: 100, editRender: { name: 'input' } },
  { field: 'dataMm', title: '数mm', width: 80, editRender: { name: 'input' } },
  { field: 'degreeMm', title: '度/数mm', width: 100, editRender: { name: 'input' } },
  { field: 'count', title: '几/个数', width: 80, editRender: { name: 'input' } },
  { field: 'incident', title: '事件', width: 80, editRender: { name: 'input' } },
  { field: 'phenomenon', title: '现象', width: 80, editRender: { name: 'input' } },
  { field: 'theme', title: '主题', width: 80, editRender: { name: 'input' } },
  { field: 'timing', title: '处于何时', width: 100, editRender: { name: 'input' } },
  { field: 'participant', title: '参与', width: 80, editRender: { name: 'input' } },
  { field: 'object', title: '对象', width: 80, editRender: { name: 'input' } },
  { field: 'other', title: '其他', width: 100, editRender: { name: 'input' } }
]

// 产品数据
const productData = ref([
  { id: '1', name: 'iPhone 15', price: '5999', stock: '100', category: '手机' },
  { id: '2', name: 'MacBook Pro', price: '12999', stock: '50', category: '电脑' },
  { id: '3', name: 'AirPods Pro', price: '1999', stock: '200', category: '耳机' }
])

const productColumns = [
  { field: 'id', title: '产品ID', width: 100, editRender: { name: 'input' }, defaultValue: '' },
  { field: 'name', title: '产品名称', width: 150, editRender: { name: 'input' }, defaultValue: '新产品' },
  { field: 'price', title: '价格', width: 100, editRender: { name: 'input' }, defaultValue: '0' },
  { field: 'stock', title: '库存', width: 100, editRender: { name: 'input' }, defaultValue: '0' },
  { field: 'category', title: '分类', width: 120, editRender: { name: 'input' }, defaultValue: '未分类' }
]

// 简化数据
const simpleData = ref([
  { name: '任务A', status: '进行中', progress: '60%' },
  { name: '任务B', status: '已完成', progress: '100%' },
  { name: '任务C', status: '未开始', progress: '0%' }
])

const simpleColumns = [
  { field: 'name', title: '任务名称', width: 150, editRender: { name: 'input' } },
  { field: 'status', title: '状态', width: 120, editRender: { name: 'input' } },
  { field: 'progress', title: '进度', width: 100, editRender: { name: 'input' } }
]

// 自定义数据
const customData = ref([
  { id: '1', title: '会议A', date: '2024-01-15', location: '会议室1', attendees: '10' },
  { id: '2', title: '会议B', date: '2024-01-16', location: '会议室2', attendees: '8' }
])

const customColumns = [
  { field: 'id', title: 'ID', width: 80, editRender: { name: 'input' } },
  { field: 'title', title: '会议标题', width: 150, editRender: { name: 'input' }, defaultValue: '新会议' },
  { field: 'date', title: '日期', width: 120, editRender: { name: 'input' } },
  { field: 'location', title: '地点', width: 120, editRender: { name: 'input' } },
  { field: 'attendees', title: '参与人数', width: 100, editRender: { name: 'input' } }
]

// 产品粘贴解析器
const productPasteParser = (pastedData, columns) => {
  const rows = pastedData.split('\n').filter(row => row.trim())
  return rows.map(row => {
    const cells = row.split('\t')
    return {
      id: cells[0] || '',
      name: cells[1] || '新产品',
      price: cells[2] || '0',
      stock: cells[3] || '0',
      category: cells[4] || '未分类'
    }
  })
}

// 事件处理函数
const handleSave = (data) => {
  console.log('保存员工数据:', data)
  alert('员工数据已保存到控制台')
}

const handleProductSave = (data) => {
  console.log('保存产品数据:', data)
  alert('产品数据已保存到控制台')
}

const handleCustomSave = (data) => {
  console.log('保存会议数据:', data)
  alert('会议数据已保存到控制台')
}

const handleRowAdd = (row) => {
  console.log('添加行:', row)
}

const handleRowDelete = (rows) => {
  console.log('删除行:', rows)
}

const handleCellEdit = (params) => {
  console.log('单元格编辑:', params)
}

const handleDragEnd = (params) => {
  console.log('拖拽完成:', params)
}
</script>

<style scoped>
.app-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.tabs {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 2px solid #e0e0e0;
}

.tab-button {
  padding: 12px 24px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
  color: #666;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
}

.tab-button:hover {
  color: #007bff;
  background-color: #f8f9fa;
}

.tab-button.active {
  color: #007bff;
  border-bottom-color: #007bff;
  font-weight: bold;
}

.tab-content {
  min-height: 600px;
}

.tab-content h2 {
  color: #333;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #e0e0e0;
}

.docs-content {
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
}

.docs-content h3 {
  color: #007bff;
  margin-top: 30px;
  margin-bottom: 15px;
}

.docs-content ul {
  margin-left: 20px;
}

.docs-content li {
  margin-bottom: 8px;
  color: #666;
}

.docs-content pre {
  background-color: #2d3748;
  color: #e2e8f0;
  padding: 15px;
  border-radius: 5px;
  overflow-x: auto;
  margin: 15px 0;
}

.docs-content code {
  font-family: 'Courier New', monospace;
}
</style>
