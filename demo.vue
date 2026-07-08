<script setup lang="ts">
import {
  DeleteOutlined,
  DownloadOutlined,
  ExportOutlined,
  PlusOutlined,
  ReloadOutlined,
  UploadOutlined,
} from '@ant-design/icons-vue'
import type { TableProps } from 'ant-design-vue'
import TreeStructureBox from './TreeStructureBox.vue'
import SearchActionBar, { type SearchFieldConfig } from './SearchActionBar.vue'
import type { TreeItem } from './TreeStructureNode.vue'
import ConfigurableTablePanel from '~/components/configurable-table-panel/index.vue'
import { createActionColumn, createTagColumn, createTextEllipsisTooltipColumn } from '~/components/configurable-table-panel/column-helpers'
import type { ToolbarButtonConfig } from '~/components/configurable-table-panel/types'
import fileTextIcon from '~/assets/images/FileText.png'
import folderOpenIcon from '~/assets/folder-open.png'

const treeBoxConfig = reactive({
  showHeader: true,
  showSearch: true,
  showDataBox: true,
  title: '菜单管理',
})

const mockTreeData: TreeItem[] = [
  {
    id: 'workbench',
    name: '工作台',
    type: '目录',
    children: [
      { id: 'workbench-catalog', name: '仪表盘目录', type: '目录' },
      { id: 'workbench-menu', name: '工作台首页', type: '菜单' },
    ],
  },
  {
    id: 'purchase',
    name: '采购到付款',
    type: '目录',
    children: [
      { id: 'purchase-requirement', name: '采购需求单我就测试一下数据量太大会是怎么显示的', type: '菜单' },
      { id: 'purchase-order', name: '采购订单', type: '业务' },
    ],
  },
  {
    id: 'system',
    name: '系统管理',
    type: '目录',
    children: [
      { id: 'system-permission', name: '权限管理', type: '菜单' },
      { id: 'system-setting', name: '系统设置', type: '菜单' },
      {
        id: 'system-auth',
        name: '认证服务',
        type: '目录',
        children: [
          { id: 'system-auth-v1', name: 'v1.1', type: '菜单' },
          { id: 'system-auth-cts', name: 'cts01', type: '菜单' },
        ],
      },
    ],
  },
]

function handleTreeSelect(node: TreeItem) {
  console.log('当前选择节点:', node)
}

function handleNodeAction(payload: { node: TreeItem; action: { key: string; label: string } }) {
  console.log('节点操作:', payload)
}

const treeActions = [
  { key: 'add', label: '新增' },
  { key: 'edit', label: '编辑' },
  { key: 'delete', label: '删除' },
]

const searchModel = ref<Record<string, unknown>>({})
const searchFields: SearchFieldConfig[] = [
  // { key: 'keyword', label: '模型数据名称', type: 'input', placeholder: '请输入模型数据名称' },
  // {
  //   key: 'status',
  //   label: '模型数据名称状态是否异常',
  //   type: 'select',
  //   placeholder: '请选择状态',
  //   options: [
  //     { label: '启用', value: 'enabled' },
  //     { label: '禁用', value: 'disabled' },
  //   ],
  // },
  // { key: 'dateRange', label: '日期', type: 'dateRange', props: { format: 'YYYY/MM/DD' } },
  // {
  //   key: 'city',
  //   label: '区域',
  //   type: 'cascader',
  //   placeholder: '请选择区域',
  //   options: [
  //     { label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] },
  //     { label: '广东', value: 'gd', children: [{ label: '深圳', value: 'sz' }] },
  //   ] as any,
  // },
  // {
  //   key: 'tags',
  //   label: '标签',
  //   type: 'select',
  //   placeholder: '请选择标签',
  //   props: { mode: 'multiple', maxTagCount: 2 },
  //   options: [
  //     { label: '选项1', value: '1' },
  //     { label: '选项2', value: '2' },
  //     { label: '选项3', value: '3' },
  //   ],
  // },
  // {
  //   key: 'owner',
  //   label: '负责人',
  //   type: 'input',
  //   placeholder: '请输入负责人',
  // },
  // {
  //   key: 'priority',
  //   label: '优先级',
  //   type: 'select',
  //   placeholder: '请选择优先级',
  //   options: [
  //     { label: '高', value: 'high' },
  //     { label: '中', value: 'medium' },
  //     { label: '低', value: 'low' },
  //   ],
  // },
  // {
  //   key: 'source',
  //   label: '来源',
  //   type: 'select',
  //   placeholder: '请选择来源',
  //   options: [
  //     { label: '系统生成', value: 'system' },
  //     { label: '人工录入', value: 'manual' },
  //     { label: '外部同步', value: 'sync' },
  //   ],
  // },
  {
    key: 'updatedAt',
    label: '更新时间',
    type: 'date',
    props: { format: 'YYYY/MM/DD' },
  },
  {
    key: 'remark',
    label: '备注',
    type: 'input',
    placeholder: '请输入备注',
  },
]

function onQuery(val: Record<string, unknown>) {
  console.log('查询参数:', val)
}

function onReset(val: Record<string, unknown>) {
  console.log('重置参数:', val)
}

function onExtraAction(payload: { key: string; value: Record<string, unknown> }) {
  console.log('更多操作:', payload)
}

/** —— 表格区：ConfigurableTablePanel 演示数据 —— */
interface DemoRow {
  id: string
  name: string
  modelType: string
  status: 'draft' | 'published' | 'disabled'
  region: string
  owner: string
  description: string
  updatedAt: string
}

const demoRegions = ['浙江 / 杭州', '广东 / 深圳', '江苏 / 南京', '四川 / 成都', '上海 / 浦东']
const demoTypes = ['主数据', '业务对象', '配置项', '接口映射']

function mockRows(total: number): DemoRow[] {
  const list: DemoRow[] = []
  const statuses: DemoRow['status'][] = ['draft', 'published', 'disabled']
  for (let i = 1; i <= total; i++) {
    const st = statuses[i % 3]
    list.push({
      id: `demo-${String(i).padStart(3, '0')}`,
      name: `模型数据_${i}_中国移动新一代ERP`,
      modelType: demoTypes[i % demoTypes.length],
      status: st,
      region: demoRegions[i % demoRegions.length],
      owner: `负责人_${i}_中国移动新一代ERP平台研发中心业务架构组`,
      description: `演示说明_${i}_用于验证td超过18字自动截断并在鼠标移入时展示完整tooltip`,
      updatedAt: `2026-03-${String((i % 28) + 1).padStart(2, '0')} 14:${String(i % 60).padStart(2, '0')}:00`,
    })
  }
  return list
}

const allTableRows = ref<DemoRow[]>(mockRows(56))
const tablePage = ref(1)
const tablePageSize = ref(20)

const pagedTableRows = computed(() => {
  const start = (tablePage.value - 1) * tablePageSize.value
  return allTableRows.value.slice(start, start + tablePageSize.value)
})

/** 多选：与 ant-design-vue Table `rowSelection` 一致，通过 ConfigurableTablePanel 的 tableProps 传入 */
const selectedRowKeys = ref<string[]>([])
const selectedRows = ref<DemoRow[]>([])

function onTableSelectionChange(keys: (string | number)[], rows: DemoRow[]) {
  selectedRowKeys.value = keys.map(String)
  selectedRows.value = rows
}

const tablePropsWithSelection = computed<Partial<TableProps>>(() => ({
  rowSelection: {
    type: 'checkbox',
    selectedRowKeys: selectedRowKeys.value,
    onChange: onTableSelectionChange,
    /** 翻页后仍保留已选 key（跨页批量操作时常用） */
    preserveSelectedRowKeys: true,
    /**
     * 表头勾选框旁出现下拉：全选当页 / 反选当页 / 清空
     * 与文档一致：https://antdv.com/components/table-cn#row-selection
     */
    // selections: true,
    /** 示例：demo-001 所在行禁止勾选 */
    getCheckboxProps: (record: DemoRow) => ({
      disabled: record.id === 'demo-001',
    }),
    columnWidth: 48,
    fixed: true,
  },
}))

const toolbarButtons: ToolbarButtonConfig[] = [
  { key: 'add', text: '新增', btnType: 'primary', icon: PlusOutlined },
  { key: 'import', text: '导入', btnType: 'default', icon: UploadOutlined },
  { key: 'export', text: '导出', btnType: 'primary', ghost: true, icon: DownloadOutlined },
  { key: 'batchExport', text: '批量导出', btnType: 'default', icon: ExportOutlined },
  { key: 'remove', text: '批量删除', btnType: 'link', danger: true, icon: DeleteOutlined },
  { key: 'refresh', text: '刷新', btnType: 'text', icon: ReloadOutlined },
]

/** 当前业务场景统一文本省略阈值，可按页面灵活调整 */
const tdEllipsisMaxChars = 18

const columns = computed<TableProps['columns']>(() => [
  createTextEllipsisTooltipColumn<DemoRow>({
    title: '模型数据名称',
    dataIndex: 'name',
    width: 240,
  }),
  createTextEllipsisTooltipColumn<DemoRow>({
    title: '模型类型',
    dataIndex: 'modelType',
    width: 120,
  }),
  createTagColumn<DemoRow>({
    title: '状态',
    dataIndex: 'status',
    width: 110,
    align: 'center',
    valueMap: {
      draft: { color: 'processing', text: '草稿' },
      published: { color: 'success', text: '已发布' },
      disabled: { color: 'default', text: '已停用' },
    },
  }),
  createTextEllipsisTooltipColumn<DemoRow>({
    title: '区域',
    dataIndex: 'region',
    width: 140,
  }),
  createTextEllipsisTooltipColumn<DemoRow>({
    title: '负责人',
    dataIndex: 'owner',
    width: 220,
  }),
  createTextEllipsisTooltipColumn<DemoRow>({
    title: '详细说明',
    dataIndex: 'description',
    width: 280,
  }),
  createTextEllipsisTooltipColumn<DemoRow>({
    title: '更新时间',
    dataIndex: 'updatedAt',
    width: 180,
  }),
  createActionColumn<DemoRow>({
    title: '操作',
    width: 200,
    fixed: 'right',
    actions: [
      {
        key: 'view',
        label: '查看',
        visible: () => true,
        /** 示例：部分行禁止「查看」（演示禁用态） */
        disabled: r => r.id === 'demo-009',
        onClick: record => console.log('查看', record),
      },
      {
        key: 'edit',
        label: '编辑',
        visible: r => r.status === 'draft',
        onClick: record => console.log('编辑', record),
      },
      {
        key: 'submit',
        label: '提交',
        visible: r => r.status === 'draft',
        /** 示例：demo-003 行「提交」禁用 */
        disabled: r => r.id === 'demo-003',
        onClick: record => console.log('提交', record),
      },
      {
        key: 'offline',
        label: '下架',
        visible: r => r.status === 'published',
        onClick: record => console.log('下架', record),
      },
      {
        key: 'enable',
        label: '启用',
        visible: r => r.status === 'disabled',
        /** 示例：停用行里 demo-008 禁止点击「启用」 */
        disabled: r => r.id === 'demo-008',
        onClick: record => console.log('启用', record),
      },
      {
        key: 'delete',
        label: '删除',
        danger: true,
        visible: r => r.status === 'draft',
        /** 示例：收起在「⋯」内时仍支持禁用（demo-006） */
        disabled: r => r.id === 'demo-006',
        onClick: record => console.log('删除', record),
      },
    ],
  }),
])

function onTableToolbar(key: string) {
  console.log('表格工具栏:', key)
}
</script>

<template>
  <section class="demo-page">
    <aside style="border-right: 1px solid #edf0f7;" class="demo-panel demo-panel--left">
      <div class="demo-panel__body">
        <TreeStructureBox
          :title="treeBoxConfig.title"
          :data="mockTreeData"
          :show-header="treeBoxConfig.showHeader"
          :show-search="treeBoxConfig.showSearch"
          :show-data-box="treeBoxConfig.showDataBox"
          :directory-icon-src="folderOpenIcon"
          :menu-icon-src="fileTextIcon"
          :actions="treeActions"
          :tag-options="[
            { key: '目录', label: '目录' },
            { key: '菜单', label: '菜单' },
            { key: '业务', label: '业务' },
          ]"
          :default-expanded-keys="['workbench', 'purchase', 'system']"
          @select="handleTreeSelect"
          @action-click="handleNodeAction"
        />
      </div>
    </aside>

    <main class="demo-main">
      <section class="demo-panel demo-panel--top">
        <div class="demo-panel__body">
          <SearchActionBar
            v-model="searchModel"
            :fields="searchFields"
            :extra-buttons="[
              { key: 'import', text: '导入' },
              { key: 'export', text: '导出' },
            ]"
            @query="onQuery"
            @reset="onReset"
            @action="onExtraAction"
          />
        </div>
      </section>

      <section class="demo-panel demo-panel--bottom">
        <div class="demo-panel__body demo-panel__body--table">
          <ConfigurableTablePanel
            v-model:current="tablePage"
            v-model:page-size="tablePageSize"
            :columns="columns"
            :data-source="pagedTableRows"
            :total="allTableRows.length"
            :toolbar-buttons="toolbarButtons"
            :table-props="tablePropsWithSelection"
            :text-ellipsis-max-chars="tdEllipsisMaxChars"
            :scroll-x="true"
            @toolbar-click="onTableToolbar"
          />
        </div>
      </section>
    </main>
  </section>
</template>

<style scoped>
.demo-page {
  display: flex;
  gap: 12px;
  width: 100%;
  height: 100%;
  background-color: #fff;
  border-radius: 8px
  ;
  /* background: linear-gradient(180deg, #230109 0%, #120107 100%); */
}

.demo-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0px;
  min-width: 0;
}

.demo-panel {
  display: flex;
  flex-direction: column;
  min-height: 0;
  /* background-color: #fff; */
  /* border: 1px solid #f2f3f5; */
  /* border-radius: 8px; */
}

.demo-panel--left {
  flex: 0 0 clamp(220px, 15vw, 320px);
  min-width: 0;
}

.demo-panel--top,
.demo-panel--bottom {
  flex: 1;
}

/* 右上区域：更像工具栏，稍微矮一点 */
.demo-panel--top {
  flex: 0 0 auto;
  /* min-height: 120px; */
}

.demo-panel--bottom {
  flex: 1 1 auto;
}

.demo-panel__body {
  flex: 1;
  min-height: 0;
  /* padding: 12px; */
  color: #000;
}

.demo-panel__body--table {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
  padding: 12px 24px;
  box-sizing: border-box;
  padding-top: 0px
  ;
}

@media (max-width: 960px) {
  .demo-page {
    flex-direction: column;
  }

  .demo-panel--left {
    flex-basis: auto;
    min-height: 180px;
  }
}
</style>
