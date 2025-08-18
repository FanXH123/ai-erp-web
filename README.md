# VXE Table Demo

一个基于 Vue 3 + Vite + VXE Table 的可编辑表格演示项目，提供了功能丰富的可复用表格组件。

## ✨ 功能特性

- 🎯 **Excel 风格交互** - 单击选中，直接输入编辑，F2 进入编辑模式
- 🔄 **撤销/重做** - 支持 Ctrl+Z/Ctrl+Y 操作，最多保存 50 步历史
- 🎪 **行拖拽排序** - 基于 Sortable.js 的拖拽功能，支持行重排序
- 📋 **Excel 复制粘贴** - 支持从 Excel 批量导入数据，智能解析
- ⌨️ **键盘导航** - 方向键、Tab、Enter 导航，支持键盘快捷操作
- 🗑️ **灵活删除** - 批量删除 + 每行删除图标，双重删除方式
- ⚙️ **高度可配置** - 丰富的配置选项，满足不同业务需求
- 🎨 **美观界面** - 现代化 UI 设计，良好的用户体验

## 🚀 快速开始

```bash
# 克隆项目
git clone <repository-url>
cd vxe-table-demo

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 📁 项目结构

```
vxe-table-demo/
├── src/
│   ├── components/
│   │   ├── EditableTable.vue    # 核心可编辑表格组件
│   │   └── README.md           # 组件详细文档
│   ├── assets/                 # 静态资源
│   ├── App.vue                # 主应用，包含多个示例
│   ├── main.js               # 应用入口
│   └── style.css            # 全局样式
├── public/                   # 公共资源
├── COMPONENT_GUIDE.md       # 组件使用指南
├── README.md               # 项目说明
├── package.json           # 项目配置
└── vite.config.js        # Vite 配置
```

## 🎮 在线演示

启动项目后，访问 `http://localhost:5173` 查看以下功能：

### 📊 表格演示 (`/table`)
- **完整功能演示** - 展示所有功能的综合使用
- **产品管理示例** - 实际业务场景的应用
- **简化版示例** - 最小化配置的使用方式
- **自定义配置示例** - 个性化配置的演示
- **使用说明** - 详细的功能介绍和使用方法

### 🏢 ERP系统演示 (`/erp`)
- **可收缩侧边栏** - 响应式菜单导航
- **采购管理模块** - 采购订单、采购入库单
- **销售管理模块** - 销售订单、销售加工单、销售发货单
- **现代化界面** - 专业的企业级UI设计
- **移动端适配** - 完美支持各种屏幕尺寸

## 🛠️ 技术栈

- **前端框架**: Vue 3 (Composition API)
- **路由管理**: Vue Router 4
- **构建工具**: Vite
- **表格组件**: VXE Table 4.x
- **拖拽功能**: Sortable.js
- **工具库**: xe-utils

## 📚 文档

- [组件使用指南](./COMPONENT_GUIDE.md) - 详细的使用说明和配置选项
- [组件 API 文档](./src/components/README.md) - 完整的 API 参考
- [ERP系统指南](./ERP_SYSTEM_GUIDE.md) - ERP系统功能说明和使用指南

## 🔧 核心组件 API

### 基础用法

```vue
<template>
  <EditableTable
    v-model:data="tableData"
    :columns="columns"
    @save="handleSave"
    @row-delete="handleRowDelete"
  />
</template>
```

### 主要 Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| data | Array | [] | 表格数据 |
| columns | Array | [] | 列配置 |
| enableUndo | Boolean | true | 启用撤销功能 |
| enableDrag | Boolean | true | 启用拖拽功能 |
| showRowActions | Boolean | true | 显示行删除图标 |

### 主要事件

| 事件名 | 参数 | 说明 |
|--------|------|------|
| save | data | 保存数据时触发 |
| row-add | row | 添加行时触发 |
| row-delete | rows | 删除行时触发 |
| cell-edit | params | 单元格编辑时触发 |

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目。

## 📄 许可证

MIT License
