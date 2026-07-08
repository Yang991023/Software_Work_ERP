<script setup lang="ts">
import {
  DeleteOutlined,
  EditOutlined,
  CopyOutlined,
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  FolderOutlined,
  FileTextOutlined,
  DownOutlined,
  CloseOutlined,
} from '@ant-design/icons-vue'
import type { TreeProps } from 'ant-design-vue'
import { message } from 'ant-design-vue'

interface SequenceConfig {
  id: number
  code: string
  app: string
  configs: {
    logic: string
    enabled: boolean
    order: number
  }[]
}

interface TreeNode {
  id: string
  name: string
  type: string
  children?: TreeNode[]
}

const mockTreeData: TreeNode[] = [
  {
    id: 'sequence',
    name: '序列配置',
    type: '目录',
    children: [
      { id: 'sequence-main', name: '统一序列配置', type: '菜单' },
      { id: 'sequence-template', name: '序列规则模板', type: '菜单' },
    ],
  },
  {
    id: 'application',
    name: '应用管理',
    type: '目录',
    children: [
      { id: 'application-list', name: '应用列表', type: '菜单' },
      { id: 'application-add', name: '新增应用', type: '菜单' },
    ],
  },
  {
    id: 'audit',
    name: '日志审计',
    type: '目录',
    children: [
      { id: 'audit-operation', name: '操作日志', type: '菜单' },
      { id: 'audit-login', name: '登录日志', type: '菜单' },
    ],
  },
  {
    id: 'system',
    name: '系统设置',
    type: '目录',
    children: [
      { id: 'system-config', name: '系统配置', type: '菜单' },
      { id: 'system-user', name: '用户管理', type: '菜单' },
    ],
  },
]

const topMenuItems = ['配置管理', '应用管理', '日志审计', '系统设置']
const activeTopMenu = ref('配置管理')

const configData = ref<SequenceConfig[]>([
  {
    id: 1,
    code: 'SEQ_ORDER',
    app: '订单系统',
    configs: [
      { logic: 'ORD{YYYY}{MM}{DD}{SEQ:6}', enabled: true, order: 1 },
    ],
  },
  {
    id: 2,
    code: 'SEQ_USER',
    app: '用户中心',
    configs: [
      { logic: 'USER{YY}{SEQ:8}', enabled: true, order: 1 },
      { logic: 'VIP{YY}{MM}{SEQ:6}', enabled: false, order: 2 },
    ],
  },
  {
    id: 3,
    code: 'SEQ_PAYMENT',
    app: '支付系统',
    configs: [
      { logic: 'PAY{YYYYMMDD}{SEQ:10}', enabled: true, order: 1 },
    ],
  },
])

const expandedKeys = ref<string[]>(['sequence', 'application', 'audit', 'system'])
const selectedTreeNode = ref<string>('sequence-main')
const autoExpandParent = ref(true)

const selectedKeys = ref<string[]>([])
const treeData = ref(mockTreeData)

const filterCode = ref('')
const filterApp = ref('')

const columns = ref([
  {
    title: '编码',
    dataIndex: 'code',
    key: 'code',
    width: 180,
    customRender: ({ text }: { text: string }) => h('span', { class: 'code-badge' }, [
      h(CopyOutlined, { class: 'code-icon' }),
      h('span', text),
    ]),
  },
  {
    title: '归属应用',
    dataIndex: 'app',
    key: 'app',
    width: 150,
    customRender: ({ text }: { text: string }) => h('span', { class: 'app-badge' }, [
      h('span', { class: 'app-dot' }),
      h('span', text),
    ]),
  },
  {
    title: '序列示例',
    dataIndex: 'sample',
    key: 'sample',
    width: 220,
    customRender: ({ record }: { record: SequenceConfig }) => {
      const activeConfig = record.configs.find((c: any) => c.enabled) || record.configs[0]
      if (!activeConfig) return '-'
      const now = new Date()
      const YYYY = now.getFullYear()
      const YY = String(YYYY).slice(-2)
      const MM = String(now.getMonth() + 1).padStart(2, '0')
      const DD = String(now.getDate()).padStart(2, '0')
      const sample = activeConfig.logic
        .replace('{YYYY}', String(YYYY))
        .replace('{YY}', YY)
        .replace('{MM}', MM)
        .replace('{DD}', DD)
        .replace(/\{SEQ:(\d+)\}/g, (_: any, n: string) => '0'.repeat(parseInt(n)))
      return h('span', { class: 'sequence-sample' }, sample)
    },
  },
  {
    title: '操作',
    key: 'action',
    width: 200,
    fixed: 'right' as const,
    customRender: ({ record }: { record: SequenceConfig }) => [
      h(
        'button',
        {
          class: 'action-btn action-btn--edit',
          onClick: () => handleEdit(record),
        },
        [h(EditOutlined), ' 编辑'],
      ),
      h(
        'button',
        {
          class: 'action-btn action-btn--copy',
          onClick: () => handleCopy(record),
        },
        [h(CopyOutlined), ' 复制'],
      ),
      h(
        'button',
        {
          class: 'action-btn action-btn--delete',
          onClick: () => handleDelete(record),
        },
        [h(DeleteOutlined), ' 删除'],
      ),
    ],
  },
])

const pagination = reactive({
  current: 1,
  pageSize: 20,
  total: computed(() => filteredData.value.length),
})

const filteredData = computed(() => {
  return configData.value.filter((item) => {
    const matchCode = !filterCode.value || item.code.toLowerCase().includes(filterCode.value.toLowerCase())
    const matchApp = !filterApp.value || item.app.toLowerCase().includes(filterApp.value.toLowerCase())
    return matchCode && matchApp
  })
})

const pagedData = computed(() => {
  const start = (pagination.current - 1) * pagination.pageSize
  return filteredData.value.slice(start, start + pagination.pageSize)
})

const showModal = ref(false)
const modalTitle = ref('新增序列配置')
const editingConfig = ref<SequenceConfig | null>(null)
const modalCode = ref('')
const modalApp = ref('')
const modalConfigCount = ref(1)
const modalConfigs = ref<{ logic: string; enabled: boolean; order: number }[]>([
  { logic: '', enabled: true, order: 1 },
])

const treeProps: TreeProps = {
  expandedKeys,
  autoExpandParent,
  selectedKeys,
}

const onExpand: TreeProps['onExpand'] = (keys) => {
  expandedKeys.value = keys as string[]
}

const onSelect: TreeProps['onSelect'] = (keys) => {
  if (keys.length > 0) {
    selectedTreeNode.value = keys[0] as string
    selectedKeys.value = keys
  }
}

function handleSearch() {
  pagination.current = 1
}

function handleReset() {
  filterCode.value = ''
  filterApp.value = ''
  pagination.current = 1
}

function openAddModal() {
  editingConfig.value = null
  modalTitle.value = '新增序列配置'
  modalCode.value = ''
  modalApp.value = ''
  modalConfigCount.value = 1
  modalConfigs.value = [{ logic: '', enabled: true, order: 1 }]
  showModal.value = true
}

function handleEdit(record: SequenceConfig) {
  editingConfig.value = record
  modalTitle.value = '编辑序列配置'
  modalCode.value = record.code
  modalApp.value = record.app
  modalConfigCount.value = record.configs.length
  modalConfigs.value = record.configs.map((c) => ({ ...c }))
  showModal.value = true
}

function handleCopy(record: SequenceConfig) {
  const newId = Math.max(...configData.value.map((c) => c.id), 0) + 1
  const newConfig: SequenceConfig = {
    ...record,
    id: newId,
    code: record.code + '_COPY',
    configs: record.configs.map((c) => ({ ...c })),
  }
  configData.value.push(newConfig)
  message.success('复制成功')
}

function handleDelete(record: SequenceConfig) {
  configData.value = configData.value.filter((c) => c.id !== record.id)
  message.success('删除成功')
}

function updateModalConfigCount() {
  const count = modalConfigCount.value || 1
  while (modalConfigs.value.length < count) {
    modalConfigs.value.push({ logic: '', enabled: true, order: modalConfigs.value.length + 1 })
  }
  while (modalConfigs.value.length > count) {
    modalConfigs.value.pop()
  }
}

function handleModalOk() {
  if (!modalCode.value.trim()) {
    message.error('请输入配置编码')
    return
  }
  if (!modalApp.value.trim()) {
    message.error('请输入归属应用')
    return
  }

  const configs = modalConfigs.value.map((c, i) => ({
    ...c,
    order: c.order || i + 1,
  }))

  if (editingConfig.value) {
    const index = configData.value.findIndex((c) => c.id === editingConfig.value!.id)
    if (index !== -1) {
      configData.value[index] = {
        ...editingConfig.value,
        code: modalCode.value,
        app: modalApp.value,
        configs,
      }
    }
    message.success('保存成功')
  } else {
    const newId = Math.max(...configData.value.map((c) => c.id), 0) + 1
    configData.value.push({
      id: newId,
      code: modalCode.value,
      app: modalApp.value,
      configs,
    })
    message.success('新增成功')
  }

  showModal.value = false
}

function handleModalCancel() {
  showModal.value = false
}

const visibleActions = ref<string[]>([])

function toggleAction(recordId: number) {
  const key = `actions-${recordId}`
  if (visibleActions.value.includes(key)) {
    visibleActions.value = visibleActions.value.filter((k) => k !== key)
  } else {
    visibleActions.value = [...visibleActions.value, key]
  }
}
</script>

<template>
  <div class="sequence-manager">
    <div class="bg-effects">
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
    </div>
    <div class="grid-pattern"></div>

    <div class="manager-container">
      <header class="top-nav">
        <div class="nav-logo">
          <div class="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="logo-text">序列配置管理</span>
        </div>
        <nav class="top-menu">
          <button
            v-for="item in topMenuItems"
            :key="item"
            :class="['top-menu-item', { active: activeTopMenu === item }]"
            @click="activeTopMenu = item"
          >
            {{ item }}
          </button>
        </nav>
        <div class="user-section">
          <div class="user-avatar">A</div>
        </div>
      </header>

      <div class="main-content">
        <aside class="sidebar">
          <div class="sidebar-card">
            <div class="sidebar-header">
              <span class="sidebar-title">菜单导航</span>
            </div>
            <a-tree
              :tree-data="treeData"
              v-model:expandedKeys="expandedKeys"
              v-model:selectedKeys="selectedKeys"
              :show-icon="true"
              :block-node="true"
              @expand="onExpand"
              @select="onSelect"
            >
              <template #icon="{ dataRef }">
                <component :is="dataRef.type === '目录' ? FolderOutlined : FileTextOutlined" />
              </template>
              <template #title="{ dataRef }">
                <span :class="['tree-node-title', { active: selectedTreeNode === dataRef.id }]">
                  {{ dataRef.name }}
                </span>
              </template>
            </a-tree>
          </div>
        </aside>

        <main class="content-area">
          <div class="page-header">
            <h1 class="page-title">统一序列配置管理</h1>
            <p class="page-subtitle">管理和配置各类业务序列的生成规则</p>
          </div>

          <section class="filter-section">
            <div class="filter-card">
              <div class="filter-header">
                <span class="filter-title">
                  <SearchOutlined />
                  筛选条件
                </span>
              </div>
              <div class="filter-form">
                <div class="form-group">
                  <label class="form-label">配置编码</label>
                  <a-input
                    v-model:value="filterCode"
                    placeholder="请输入配置编码"
                    class="filter-input"
                    allow-clear
                  />
                </div>
                <div class="form-group">
                  <label class="form-label">归属应用</label>
                  <a-input
                    v-model:value="filterApp"
                    placeholder="请输入应用名称"
                    class="filter-input"
                    allow-clear
                  />
                </div>
                <div class="filter-actions">
                  <a-button type="primary" class="btn-search" @click="handleSearch">
                    <SearchOutlined />
                    查询
                  </a-button>
                  <a-button class="btn-reset" @click="handleReset">
                    <ReloadOutlined />
                    重置
                  </a-button>
                </div>
              </div>
            </div>
          </section>

          <section class="table-section">
            <div class="table-card">
              <div class="table-header">
                <span class="table-title">
                  <FileTextOutlined style="color: var(--primary-light); margin-right: 8px;" />
                  配置列表
                </span>
                <a-button type="primary" class="btn-add" @click="openAddModal">
                  <PlusOutlined />
                  新增配置
                </a-button>
              </div>
              <div class="table-wrapper">
                <a-table
                  :columns="columns"
                  :data-source="pagedData"
                  :pagination="{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: pagination.total,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total: number) => `共 ${total} 条`,
                  }"
                  :scroll="{ x: 800 }"
                  :row-key="(record: SequenceConfig) => record.id"
                  class="data-table"
                >
                  <template #bodyCell="{ column, record }">
                    <template v-if="column.key === 'code'">
                      <span class="code-badge">
                        <CopyOutlined class="code-icon" />
                        {{ record.code }}
                      </span>
                    </template>
                    <template v-else-if="column.key === 'app'">
                      <span class="app-badge">
                        <span class="app-dot"></span>
                        {{ record.app }}
                      </span>
                    </template>
                    <template v-else-if="column.key === 'sample'">
                      <span class="sequence-sample">
                        {{ (() => {
                          const activeConfig = record.configs.find((c: any) => c.enabled) || record.configs[0]
                          if (!activeConfig) return '-'
                          const now = new Date()
                          const YYYY = now.getFullYear()
                          const YY = String(YYYY).slice(-2)
                          const MM = String(now.getMonth() + 1).padStart(2, '0')
                          const DD = String(now.getDate()).padStart(2, '0')
                          return activeConfig.logic
                            .replace('{YYYY}', String(YYYY))
                            .replace('{YY}', YY)
                            .replace('{MM}', MM)
                            .replace('{DD}', DD)
                            .replace(/\{SEQ:(\d+)\}/g, (_: any, n: string) => '0'.repeat(parseInt(n)))
                        })() }}
                      </span>
                    </template>
                    <template v-else-if="column.key === 'action'">
                      <div class="action-buttons">
                        <button class="action-btn action-btn--edit" @click="handleEdit(record)">
                          <EditOutlined /> 编辑
                        </button>
                        <button class="action-btn action-btn--copy" @click="handleCopy(record)">
                          <CopyOutlined /> 复制
                        </button>
                        <button class="action-btn action-btn--delete" @click="handleDelete(record)">
                          <DeleteOutlined /> 删除
                        </button>
                      </div>
                    </template>
                  </template>
                </a-table>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>

    <a-modal
      v-model:open="showModal"
      :title="modalTitle"
      :width="720"
      :footer="null"
      :closable="true"
      :mask-closable="false"
      class="config-modal"
      @cancel="handleModalCancel"
    >
      <div class="modal-body">
        <div class="modal-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">配置编码</label>
              <a-input
                v-model:value="modalCode"
                placeholder="例如：SEQ_ORDER"
                class="modal-input"
              />
            </div>
            <div class="form-group">
              <label class="form-label">归属应用</label>
              <a-input
                v-model:value="modalApp"
                placeholder="例如：订单系统"
                class="modal-input"
              />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group form-group--inline">
              <label class="form-label">配置条数</label>
              <a-input-number
                v-model:value="modalConfigCount"
                :min="1"
                :max="10"
                class="count-input"
                @change="updateModalConfigCount"
              />
            </div>
          </div>
          <div class="config-items-section">
            <label class="form-label">序列配置</label>
            <div class="config-items">
              <div
                v-for="(config, index) in modalConfigs"
                :key="index"
                class="config-item"
              >
                <div class="config-item-header">
                  <div class="config-item-title">
                    <span class="config-number">{{ index + 1 }}</span>
                    配置项 {{ index + 1 }}
                  </div>
                  <div class="toggle-wrapper">
                    <span class="toggle-label">启用</span>
                    <a-switch v-model:checked="config.enabled" />
                  </div>
                </div>
                <div class="config-item-content">
                  <div class="form-group form-group--logic">
                    <label class="form-label">序列生成逻辑</label>
                    <a-input
                      v-model:value="config.logic"
                      placeholder="例如：{PREFIX}{YYYY}{SEQ:6}"
                      class="modal-input"
                    />
                  </div>
                  <div class="form-group form-group--order">
                    <label class="form-label">排序</label>
                    <a-input-number
                      v-model:value="config.order"
                      :min="1"
                      :max="99"
                      class="order-input"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <a-button @click="handleModalCancel">取消</a-button>
        <a-button type="primary" @click="handleModalOk">保存</a-button>
      </div>
    </a-modal>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

.sequence-manager {
  position: relative;
  min-height: 100vh;
  background: var(--bg-darker, #020617);
  color: var(--text-main, #f8fafc);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.bg-effects {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.4;
  animation: float 25s ease-in-out infinite;
}

.blob-1 {
  width: 600px;
  height: 600px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  top: -200px;
  left: -150px;
}

.blob-2 {
  width: 500px;
  height: 500px;
  background: linear-gradient(135deg, #ec4899 0%, #f472b6 100%);
  bottom: -100px;
  right: -100px;
  animation-delay: -10s;
}

.blob-3 {
  width: 400px;
  height: 400px;
  background: linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -5s;
  opacity: 0.2;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25% { transform: translate(50px, -50px) scale(1.05); }
  50% { transform: translate(-30px, 30px) scale(0.95); }
  75% { transform: translate(20px, 50px) scale(1.02); }
}

.grid-pattern {
  position: fixed;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  z-index: 0;
  pointer-events: none;
}

.manager-container {
  position: relative;
  z-index: 1;
  min-height: 100vh;
}

.top-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
  padding: 0 32px;
  background: rgba(2, 6, 23, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.5);
}

.logo-text {
  font-size: 20px;
  font-weight: 800;
  background: linear-gradient(135deg, #fff 0%, rgba(255, 255, 255, 0.7) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.top-menu {
  display: flex;
  gap: 8px;
}

.top-menu-item {
  padding: 10px 24px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 14px;
  color: var(--text-muted, #94a3b8);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: none;
  background: transparent;
  font-family: inherit;
}

.top-menu-item:hover {
  color: var(--text-main, #f8fafc);
  background: var(--glass-hover, rgba(255, 255, 255, 0.06));
}

.top-menu-item.active {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.5);
}

.user-section {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: linear-gradient(135deg, #22d3ee 0%, #6366f1 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: white;
}

.main-content {
  display: flex;
  gap: 24px;
  padding: 24px;
  max-width: 1600px;
  margin: 0 auto;
  animation: fadeInUp 0.4s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.sidebar {
  width: 280px;
  flex-shrink: 0;
}

.sidebar-card {
  background: var(--bg-card, rgba(15, 23, 42, 0.6));
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
  border-radius: 16px;
  padding: 20px;
  position: sticky;
  top: 94px;
  backdrop-filter: blur(10px);
}

.sidebar-header {
  margin-bottom: 16px;
}

.sidebar-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-muted, #94a3b8);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

:deep(.ant-tree) {
  background: transparent;
  color: var(--text-main, #f8fafc);
}

:deep(.ant-tree .ant-tree-node-content-wrapper) {
  color: var(--text-main, #f8fafc);
}

:deep(.ant-tree .ant-tree-node-content-wrapper:hover) {
  background: var(--glass-hover, rgba(255, 255, 255, 0.06));
}

:deep(.ant-tree .ant-tree-node-selected .ant-tree-node-content-wrapper) {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.1) 100%) !important;
  color: #818cf8 !important;
}

:deep(.ant-tree .ant-tree-iconEle) {
  color: var(--text-muted, #94a3b8);
}

:deep(.ant-tree .ant-tree-node-selected .ant-tree-iconEle) {
  color: #818cf8;
}

:deep(.ant-tree-switcher) {
  color: var(--text-muted, #94a3b8);
}

.tree-node-title.active {
  color: #818cf8;
  font-weight: 600;
}

.content-area {
  flex: 1;
  min-width: 0;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #fff 0%, rgba(255, 255, 255, 0.7) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-subtitle {
  color: var(--text-muted, #94a3b8);
  font-size: 16px;
}

.filter-section {
  margin-bottom: 24px;
  animation: fadeInUp 0.4s ease 0.1s both;
}

.filter-card {
  background: var(--bg-card, rgba(15, 23, 42, 0.6));
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
  border-radius: 16px;
  padding: 20px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.filter-card:hover {
  border-color: var(--glass-border-hover, rgba(255, 255, 255, 0.15));
}

.filter-header {
  margin-bottom: 16px;
}

.filter-title {
  font-weight: 700;
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #818cf8;
}

.filter-form {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: flex-end;
}

.form-group {
  flex: 1;
  min-width: 200px;
}

.form-group--inline {
  flex: 0 0 auto;
  min-width: auto;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted, #94a3b8);
  margin-bottom: 8px;
}

.filter-input {
  background: rgba(0, 0, 0, 0.3) !important;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  border-radius: 10px !important;
  color: var(--text-main, #f8fafc) !important;
  transition: all 0.3s ease !important;
}

.filter-input:focus,
.filter-input:hover {
  border-color: #6366f1 !important;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1) !important;
}

.filter-actions {
  display: flex;
  gap: 12px;
  flex-shrink: 0;
}

.btn-search {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%) !important;
  border: none !important;
  box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.5) !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;
}

.btn-search:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 15px 40px -10px rgba(99, 102, 241, 0.6) !important;
}

.btn-reset {
  background: var(--glass, rgba(255, 255, 255, 0.03)) !important;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  color: var(--text-main, #f8fafc) !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;
}

.btn-reset:hover {
  background: var(--glass-hover, rgba(255, 255, 255, 0.06)) !important;
  border-color: var(--glass-border-hover, rgba(255, 255, 255, 0.15)) !important;
  transform: translateY(-2px) !important;
}

.table-section {
  animation: fadeInUp 0.4s ease 0.2s both;
}

.table-card {
  background: var(--bg-card, rgba(15, 23, 42, 0.6));
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
  border-radius: 16px;
  overflow: hidden;
  backdrop-filter: blur(10px);
}

.table-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
}

.table-title {
  font-weight: 700;
  font-size: 18px;
}

.btn-add {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;
  border: none !important;
  box-shadow: 0 10px 30px -10px rgba(16, 185, 129, 0.5) !important;
  font-weight: 600 !important;
  transition: all 0.3s ease !important;
}

.btn-add:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 15px 40px -10px rgba(16, 185, 129, 0.6) !important;
}

.table-wrapper {
  padding: 0;
}

:deep(.ant-table) {
  background: transparent !important;
}

:deep(.ant-table-thead > tr > th) {
  background: rgba(255, 255, 255, 0.02) !important;
  color: var(--text-muted, #94a3b8) !important;
  font-weight: 700 !important;
  font-size: 13px !important;
  text-transform: uppercase !important;
  letter-spacing: 0.05em !important;
  border-bottom: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  padding: 16px 20px !important;
}

:deep(.ant-table-tbody > tr > td) {
  border-bottom: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  padding: 16px 20px !important;
  color: var(--text-main, #f8fafc) !important;
}

:deep(.ant-table-tbody > tr:hover > td) {
  background: rgba(255, 255, 255, 0.02) !important;
}

:deep(.ant-table-tbody > tr:last-child > td) {
  border-bottom: none !important;
}

:deep(.ant-pagination) {
  padding: 16px 20px !important;
}

:deep(.ant-pagination-item) {
  background: var(--glass, rgba(255, 255, 255, 0.03)) !important;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  border-radius: 8px !important;
}

:deep(.ant-pagination-item a) {
  color: var(--text-main, #f8fafc) !important;
}

:deep(.ant-pagination-item-active) {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%) !important;
  border-color: transparent !important;
}

:deep(.ant-table-wrapper .ant-table) {
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.1) transparent;
}

.code-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 8px;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: #818cf8;
}

.code-icon {
  font-size: 12px;
}

.app-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.2);
  border-radius: 8px;
  font-size: 13px;
  color: #22d3ee;
}

.app-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22d3ee;
}

.sequence-sample {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: var(--text-muted, #94a3b8);
  background: rgba(0, 0, 0, 0.3);
  padding: 6px 10px;
  border-radius: 8px;
  display: inline-block;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 1px solid;
  font-family: inherit;
}

.action-btn--edit {
  background: rgba(99, 102, 241, 0.1);
  border-color: rgba(99, 102, 241, 0.3);
  color: #818cf8;
}

.action-btn--edit:hover {
  background: rgba(99, 102, 241, 0.2);
  transform: translateY(-2px);
}

.action-btn--copy {
  background: rgba(34, 211, 238, 0.1);
  border-color: rgba(34, 211, 238, 0.2);
  color: #22d3ee;
}

.action-btn--copy:hover {
  background: rgba(34, 211, 238, 0.2);
  transform: translateY(-2px);
}

.action-btn--delete {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.3);
  color: #ef4444;
}

.action-btn--delete:hover {
  background: rgba(239, 68, 68, 0.2);
  transform: translateY(-2px);
}

.config-modal :deep(.ant-modal-content) {
  background: var(--bg-dark, #0f172a) !important;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
  border-radius: 20px;
}

.config-modal :deep(.ant-modal-header) {
  background: transparent !important;
  border-bottom: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
}

.config-modal :deep(.ant-modal-title) {
  color: var(--text-main, #f8fafc) !important;
  font-weight: 700 !important;
  font-size: 18px !important;
}

.config-modal :deep(.ant-modal-close) {
  color: var(--text-muted, #94a3b8) !important;
}

.config-modal :deep(.ant-modal-close:hover) {
  color: var(--text-main, #f8fafc) !important;
}

.modal-body {
  padding: 24px;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-row .form-group {
  flex: 1;
}

.modal-input {
  background: rgba(0, 0, 0, 0.3) !important;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  border-radius: 10px !important;
  color: var(--text-main, #f8fafc) !important;
  transition: all 0.3s ease !important;
}

.modal-input:focus,
.modal-input:hover {
  border-color: #6366f1 !important;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1) !important;
}

.count-input {
  background: rgba(0, 0, 0, 0.3) !important;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  border-radius: 10px !important;
  color: var(--text-main, #f8fafc) !important;
}

.config-items-section {
  margin-top: 8px;
}

.config-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 12px;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 8px;
}

.config-items::-webkit-scrollbar {
  width: 6px;
}

.config-items::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.02);
  border-radius: 3px;
}

.config-items::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.config-items::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.15);
}

.config-item {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
  border-radius: 14px;
  padding: 16px;
  transition: all 0.3s ease;
}

.config-item:hover {
  border-color: var(--glass-border-hover, rgba(255, 255, 255, 0.15));
}

.config-item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.config-item-title {
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.config-number {
  width: 28px;
  height: 28px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}

.toggle-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toggle-label {
  font-size: 13px;
  color: var(--text-muted, #94a3b8);
}

.config-item-content {
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 12px;
  align-items: end;
}

.form-group--logic {
  margin-bottom: 0;
}

.form-group--order {
  margin-bottom: 0;
  min-width: 120px;
}

.order-input {
  width: 100% !important;
  background: rgba(0, 0, 0, 0.3) !important;
  border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08)) !important;
  border-radius: 10px !important;
  color: var(--text-main, #f8fafc) !important;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid var(--glass-border, rgba(255, 255, 255, 0.08));
  background: rgba(0, 0, 0, 0.2);
}

@media (max-width: 1024px) {
  .main-content {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
  }

  .sidebar-card {
    position: static;
  }
}

@media (max-width: 768px) {
  .top-nav {
    padding: 0 16px;
  }

  .top-menu {
    display: none;
  }

  .main-content {
    padding: 16px;
  }

  .filter-form {
    flex-direction: column;
  }

  .form-group {
    min-width: 100%;
  }

  .filter-actions {
    width: 100%;
  }

  .filter-actions .btn {
    flex: 1;
  }

  .form-row {
    flex-direction: column;
  }

  .config-item-content {
    grid-template-columns: 1fr;
  }
}
</style>