import { useState } from 'react'
import { Plus, Edit, Trash2, Play, Pause, Search, Filter, MoreVertical, Check, Send } from 'lucide-react'
import { Template, TemplateStatus, TemplateOwner } from '../types/template'
import { mockTemplates, mockBusinessObjects, statusOptions } from '../data/mockData'

const ownerLabels: Record<TemplateOwner, string> = {
  system_management: '系统管理',
  basic_data_service: '基础数据服务',
  development_center: '开发中心',
  accounts_payable: '应付核算',
  purchase_order: '采购订单',
  cost_accounting: '成本核算',
  sub_ledger: '子分类账',
  general_ledger: '总账中心服务',
  engineering: '工程',
  asset: '资产',
  revenue: '收入',
  settlement: '结算',
  accounts_receivable: '应收',
  command_dispatch: '指挥调度',
  operations: '运维运营'
}

const ownerOptions = Object.entries(ownerLabels).map(([value, label]) => ({ value, label }))

interface TemplateListProps {
  onNavigate: (page: 'design', templateId?: string) => void
}

const statusLabels: Record<TemplateStatus, string> = {
  draft: '草稿',
  in_approval: '审批中',
  enabled: '已启用',
  disabled: '停用'
}

const statusColors: Record<TemplateStatus, string> = {
  draft: 'bg-yellow-100 text-yellow-800',
  in_approval: 'bg-purple-100 text-purple-800',
  enabled: 'bg-green-100 text-green-800',
  disabled: 'bg-gray-100 text-gray-500'
}

export function TemplateList({ onNavigate }: TemplateListProps) {
  const [templates, setTemplates] = useState<Template[]>(mockTemplates)
  const [searchKey, setSearchKey] = useState('')
  const [templateNameSearch, setTemplateNameSearch] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [selectedOwner, setSelectedOwner] = useState<string>('all')
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const filteredTemplates = templates.filter(template => {
    const matchesCode = searchKey === '' || 
      template.templateCode.toLowerCase().includes(searchKey.toLowerCase())
    
    const matchesName = templateNameSearch === '' ||
      template.templateName.toLowerCase().includes(templateNameSearch.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || template.status === selectedStatus
    
    const matchesOwner = selectedOwner === 'all' || template.templateOwner === selectedOwner
    
    return matchesCode && matchesName && matchesStatus && matchesOwner
  })

  const handleResetFilters = () => {
    setSearchKey('')
    setTemplateNameSearch('')
    setSelectedStatus('all')
    setSelectedOwner('all')
  }

  const handleAdd = () => {
    onNavigate('design')
  }

  const handleEdit = (id: string) => {
    onNavigate('design', id)
  }

  const handleToggleStatus = (template: Template) => {
    const newStatus: TemplateStatus = template.status === 'enabled' ? 'disabled' : 'enabled'
    setTemplates(prev => prev.map(t => 
      t.id === template.id ? { ...t, status: newStatus } : t
    ))
  }

  const handleDelete = (id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id))
    setConfirmDelete(null)
  }

  const handlePublish = (template: Template) => {
    if (template.status !== 'draft') return
    setTemplates(prev => prev.map(t => 
      t.id === template.id ? { ...t, status: 'in_approval' } : t
    ))
  }

  const handleApprove = (template: Template) => {
    if (template.status !== 'in_approval') return
    setTemplates(prev => prev.map(t => 
      t.id === template.id ? { ...t, status: 'enabled' } : t
    ))
  }

  const getStatusActions = (template: Template) => {
    const actions = []
    
    if (template.status === 'draft') {
      actions.push(
        <button
          key="publish"
          onClick={() => handlePublish(template)}
          className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 p-1.5 rounded transition-colors"
          title="发布"
        >
          <Send size={16} />
        </button>
      )
    }
    
    if (template.status === 'in_approval') {
      actions.push(
        <button
          key="approve"
          onClick={() => handleApprove(template)}
          className="text-green-600 hover:text-green-700 hover:bg-green-50 p-1.5 rounded transition-colors"
          title="审批通过"
        >
          <Check size={16} />
        </button>
      )
    }
    
    if (template.status === 'enabled') {
      actions.push(
        <button
          key="disable"
          onClick={() => handleToggleStatus(template)}
          className="text-orange-600 hover:text-orange-700 hover:bg-orange-50 p-1.5 rounded transition-colors"
          title="停用"
        >
          <Pause size={16} />
        </button>
      )
    }
    
    if (template.status === 'disabled') {
      actions.push(
        <button
          key="enable"
          onClick={() => handleToggleStatus(template)}
          className="text-green-600 hover:text-green-700 hover:bg-green-50 p-1.5 rounded transition-colors"
          title="启用"
        >
          <Play size={16} />
        </button>
      )
    }
    
    return actions.length > 0 ? (
      <>{actions}</>
    ) : null
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">模板管理</h1>
        <p className="text-gray-500 mt-1">管理系统中所有业务单据模板</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-100">
          <div className="grid grid-cols-12 gap-4 items-end">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">模板编号</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="请输入编号"
                  value={searchKey}
                  onChange={(e) => setSearchKey(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">模板名称</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="请输入名称"
                  value={templateNameSearch}
                  onChange={(e) => setTemplateNameSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">模板归属</label>
              <select
                value={selectedOwner}
                onChange={(e) => setSelectedOwner(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">全部</option>
                {ownerOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">状态</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="all">全部</option>
                <option value="draft">草稿</option>
                <option value="in_approval">审批中</option>
                <option value="enabled">已启用</option>
                <option value="disabled">停用</option>
              </select>
            </div>
            <div className="col-span-4 flex gap-2 justify-end">
              <button
                className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                查询
              </button>
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                重置
              </button>
              <button
                onClick={handleAdd}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                <Plus size={16} />
                新增模板
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">模板编号</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">模板名称</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">模板归属</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">创建人</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">创建时间</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">状态</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTemplates.map(template => (
                <tr key={template.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 font-mono">{template.templateCode}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">{template.templateName}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{ownerLabels[template.templateOwner]}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{template.creator}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">{template.createTime}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[template.status]}`}>
                      {statusLabels[template.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-1">
                      {template.status !== 'enabled' && (
                        <button
                          onClick={() => handleEdit(template.id)}
                          className="text-gray-600 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded transition-colors"
                          title="编辑"
                        >
                          <Edit size={16} />
                        </button>
                      )}
                      {getStatusActions(template)}
                      {template.status !== 'enabled' && (
                        <button
                          onClick={() => setConfirmDelete(template.id)}
                          className="text-gray-600 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors"
                          title="删除"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                      <button className="text-gray-600 hover:text-gray-800 hover:bg-gray-100 p-1.5 rounded transition-colors" title="更多">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTemplates.length === 0 && (
          <div className="p-12 text-center">
            <div className="text-gray-400 mb-2">暂无数据</div>
            <p className="text-gray-500 text-sm">当前筛选条件下没有找到模板</p>
          </div>
        )}

        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <span>共 {filteredTemplates.length} 条记录</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              上一页
            </button>
            <span className="px-2">1 / 1</span>
            <button className="px-3 py-1 rounded border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              下一页
            </button>
          </div>
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mx-4">
            <div className="text-lg font-medium text-gray-900 mb-2">确认删除</div>
            <p className="text-gray-600 mb-6">确定要删除此模板吗？此操作不可恢复。</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
