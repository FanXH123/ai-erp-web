import request from '../utils/request'

// 获取采购订单列表
export function getPurchaseOrderList(params) {
  return request({
    url: '/purchase/orders',
    method: 'get',
    params
  })
}

// 获取采购订单详情
export function getPurchaseOrderDetail(id) {
  return request({
    url: `/purchase/orders/${id}`,
    method: 'get'
  })
}

// 创建采购订单
export function createPurchaseOrder(data) {
  return request({
    url: '/purchase/orders',
    method: 'post',
    data
  })
}

// 更新采购订单
export function updatePurchaseOrder(id, data) {
  return request({
    url: `/purchase/orders/${id}`,
    method: 'put',
    data
  })
}

// 删除采购订单
export function deletePurchaseOrder(id) {
  return request({
    url: `/purchase/orders/${id}`,
    method: 'delete'
  })
}

// 获取采购入库单列表
export function getPurchaseReceiptList(params) {
  return request({
    url: '/purchase/receipts',
    method: 'get',
    params
  })
}

// 获取销售订单列表
export function getSalesOrderList(params) {
  return request({
    url: '/sales/orders',
    method: 'get',
    params
  })
}

// 创建销售订单
export function createSalesOrder(data) {
  return request({
    url: '/sales/orders',
    method: 'post',
    data
  })
}

// 获取销售加工单列表
export function getSalesProcessingList(params) {
  return request({
    url: '/sales/processing',
    method: 'get',
    params
  })
}

// 获取销售发货单列表
export function getSalesDeliveryList(params) {
  return request({
    url: '/sales/delivery',
    method: 'get',
    params
  })
}
