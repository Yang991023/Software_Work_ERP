import { Home, User, Building2, FileBarChart, Settings, Code2, Package, Receipt, Database, DollarSign } from 'lucide-react';
import React from 'react';

export type PageType = string;

// 菜单项接口：支持多级嵌套
export interface MenuItem {
  id: string;
  name: string;
  icon?: React.ReactNode;
  page?: string;      // 叶子节点对应的页面标识符
  children?: MenuItem[];
}

// 一级模块（顶部菜单）
export interface TopModule {
  id: string;
  name: string;
  icon: string;        // 图标名称（用于 TopMenu 渲染）
  children: MenuItem[]; // 侧边栏的多级菜单
}

// 完整菜单配置
export const MENU_CONFIG: TopModule[] = [
  {
    id: 'workbench',
    name: '工作台',
    icon: 'grid',
    children: [
      {
        id: 'my',
        name: '我的',
        icon: React.createElement(User, { size: 14 }),
        children: [
          { id: 'my-todo', name: '我的待办', page: 'myTodo' },
          { id: 'my-notice', name: '我的通知', page: 'myNotice' },
          { id: 'my-document', name: '我的单据', page: 'myDocument' },
          { id: 'my-report', name: '我的报表', page: 'myReport' },
          { id: 'my-function', name: '我的功能', page: 'myFunction' },
          { id: 'my-center', name: '个人中心', page: 'myCenter' },
        ],
      },
      {
        id: 'company',
        name: '公司租户管理',
        icon: React.createElement(Building2, { size: 14 }),
        children: [
          { id: 'company-manage', name: '公司管理', page: 'companyManage' },
        ],
      },
      {
        id: 'report',
        name: '报表管理',
        icon: React.createElement(FileBarChart, { size: 14 }),
        children: [
          { id: 'report-list', name: '报表列表', page: 'reportList' },
        ],
      },
    ],
  },
  {
    id: 'procurement',
    name: '采购到付款',
    icon: 'shopping-cart',
    children: [
      {
        id: 'purchase',
        name: '采购管理',
        icon: React.createElement(Package, { size: 14 }),
        children: [
          {
            id: 'purchase-order',
            name: '采购订单',
            children: [
              { id: 'order-new', name: '新建采购订单', page: 'purchase-order-new' },
              { id: 'order-list', name: '采购订单列表', page: 'purchase-order-list' },
              { id: 'order-approval', name: '采购订单审批', page: 'purchase-order-approval' },
            ],
          },
          {
            id: 'purchase-receipt',
            name: '采购收货',
            children: [
              { id: 'receipt-new', name: '新建收货单', page: 'purchase-receipt-new' },
              { id: 'receipt-list', name: '收货单列表', page: 'purchase-receipt-list' },
            ],
          },
        ],
      },
      {
        id: 'supplier',
        name: '供应商管理',
        icon: React.createElement(User, { size: 14 }),
        children: [
          { id: 'supplier-list', name: '供应商列表', page: 'supplier-list' },
          { id: 'supplier-eval', name: '供应商评估', page: 'supplier-eval' },
        ],
      },
      {
        id: 'payment',
        name: '付款管理',
        icon: React.createElement(DollarSign, { size: 14 }),
        children: [
          { id: 'payment-apply', name: '付款申请', page: 'payment-apply' },
          { id: 'payment-list', name: '付款单列表', page: 'payment-list' },
        ],
      },
    ],
  },
  {
    id: 'accounting',
    name: '核算到报告',
    icon: 'file-text',
    children: [
      {
        id: 'gl',
        name: '总账管理',
        icon: React.createElement(Receipt, { size: 14 }),
        children: [
          {
            id: 'voucher',
            name: '凭证管理',
            children: [
              { id: 'voucher-new', name: '新增凭证', page: 'voucher-new' },
              { id: 'voucher-list', name: '凭证列表', page: 'voucher-list' },
            ],
          },
          {
            id: 'report',
            name: '财务报表',
            children: [
              { id: 'balance-sheet', name: '资产负债表', page: 'balance-sheet' },
              { id: 'income', name: '利润表', page: 'income-statement' },
              { id: 'cash-flow', name: '现金流量表', page: 'cash-flow' },
            ],
          },
        ],
      },
      {
        id: 'ap',
        name: '应付管理',
        children: [
          { id: 'ap-invoice', name: '应付发票', page: 'ap-invoice' },
          { id: 'ap-payment', name: '应付付款', page: 'ap-payment' },
        ],
      },
    ],
  },
  {
    id: 'project',
    name: '项目到资产',
    icon: 'building',
    children: [
      {
        id: 'project-manage',
        name: '项目管理',
        children: [
          { id: 'project-list', name: '项目列表', page: 'project-list' },
          { id: 'project-budget', name: '项目预算', page: 'project-budget' },
        ],
      },
      {
        id: 'asset-manage',
        name: '资产管理',
        children: [
          { id: 'asset-card', name: '资产卡片', page: 'asset-card' },
          { id: 'asset-dep', name: '资产折旧', page: 'asset-dep' },
          { id: 'asset-transfer', name: '资产调拨', page: 'asset-transfer' },
        ],
      },
    ],
  },
  {
    id: 'sales',
    name: '销售到收入',
    icon: 'credit-card',
    children: [
      {
        id: 'sale-order',
        name: '销售订单',
        children: [
          { id: 'so-new', name: '新建销售订单', page: 'sales-order-new' },
          { id: 'so-list', name: '销售订单列表', page: 'sales-order-list' },
        ],
      },
      {
        id: 'ar',
        name: '应收管理',
        children: [
          { id: 'ar-invoice', name: '应收发票', page: 'ar-invoice' },
          { id: 'ar-receipt', name: '应收收款', page: 'ar-receipt' },
        ],
      },
    ],
  },
  {
    id: 'masterdata',
    name: '基础数据管理',
    icon: 'database',
    children: [
      {
        id: 'org',
        name: '组织架构',
        children: [
          { id: 'org-company', name: '公司信息', page: 'org-company' },
          { id: 'org-dept', name: '部门管理', page: 'org-dept' },
          { id: 'org-employee', name: '员工管理', page: 'org-employee' },
        ],
      },
      {
        id: 'dict',
        name: '数据字典',
        children: [
          { id: 'dict-category', name: '字典分类', page: 'dict-category' },
          { id: 'dict-item', name: '字典项', page: 'dict-item' },
        ],
      },
    ],
  },
  {
    id: 'devcenter',
    name: '智能应用开发',
    icon: 'code',
    children: [
      {
        id: 'process',
        name: '流程管理',
        icon: React.createElement(Code2, { size: 14 }),
        children: [
          { id: 'process-list', name: '流程管理', page: 'processManagement' },
        ],
      },
      {
        id: 'ai-model',
        name: 'AI模型管理',
        icon: React.createElement(Code2, { size: 14 }),
        children: [
          { id: 'ai-model-list', name: '模型列表', page: 'ai-model-list' },
          { id: 'ai-train', name: '模型训练', page: 'ai-train' },
        ],
      },
    ],
  },
  {
    id: 'system',
    name: '系统管理',
    icon: 'settings',
    children: [
      {
        id: 'system-user',
        name: '用户管理',
        icon: React.createElement(User, { size: 14 }),
        children: [
          { id: 'user-list', name: '用户列表', page: 'user' },
          { id: 'role', name: '角色管理', page: 'role' },
          { id: 'permission', name: '权限分配', page: 'permission' },
        ],
      },
      {
        id: 'system-config',
        name: '系统配置',
        icon: React.createElement(Settings, { size: 14 }),
        children: [
          { id: 'config-params', name: '参数配置', page: 'config-params' },
          { id: 'config-dict', name: '字典管理', page: 'config-dict' },
        ],
      },
    ],
  },
];

// 获取指定 ID 的模块
export const getModuleById = (id: string): TopModule | undefined => {
  return MENU_CONFIG.find((m) => m.id === id);
};

// 获取模块名称
export const getModuleName = (id: string): string => {
  return getModuleById(id)?.name || '';
};


