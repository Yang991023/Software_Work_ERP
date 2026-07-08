import { useState, useEffect } from 'react'
import { ArrowLeft, Save, Send, Plus, Trash2, Search, X, Copy, ChevronDown, ChevronUp, RefreshCw, GitBranch } from 'lucide-react'
import { BusinessObjectMeta, FieldMeta, TemplateFieldConfig, TemplateDetailRow, SequenceRule, Template, TemplateOwner } from '../types/template'
import { mockBusinessObjects, mockSequenceRules, mockTemplates } from '../data/mockData'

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

interface TemplateDesignProps {
  templateId: string | null
  onBack: () => void
  onNavigate: (page: 'design', templateId?: string) => void
}

export function TemplateDesign({ templateId, onBack }: TemplateDesignProps) {
  const [selectedBOCode, setSelectedBOCode] = useState<string>('')
  const [templateName, setTemplateName] = useState('')
  const [templateRemark, setTemplateRemark] = useState('')
  const [fieldConfigs, setFieldConfigs] = useState<TemplateFieldConfig[]>([])
  const [includedFields, setIncludedFields] = useState<string[]>([])
  const [detailTableRows, setDetailTableRows] = useState<Record<string, TemplateDetailRow[]>>({})
  const [selectedSequenceRule, setSelectedSequenceRule] = useState<string>('')
  const [showSequenceRuleModal, setShowSequenceRuleModal] = useState(false)
  const [expandedTables, setExpandedTables] = useState<Record<string, boolean>>({})
  const [searchModalOpen, setSearchModalOpen] = useState(false)
  const [searchFieldMeta, setSearchFieldMeta] = useState<FieldMeta | null>(null)
  const [searchValue, setSearchValue] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [baseTemplateId, setBaseTemplateId] = useState<string | null>(null)
  const [showBaseTemplateModal, setShowBaseTemplateModal] = useState(false)
  const [showAddFieldModal, setShowAddFieldModal] = useState(false)
  const [showAddTableFieldModal, setShowAddTableFieldModal] = useState(false)
  const [selectedTableCode, setSelectedTableCode] = useState<string | null>(null)
  const [includedTables, setIncludedTables] = useState<string[]>([])
  const [tableFields, setTableFields] = useState<Record<string, string[]>>({})
  const [tableCustomNames, setTableCustomNames] = useState<Record<string, string>>({})
  const [tableSequenceRules, setTableSequenceRules] = useState<Record<string, string>>({})
  const [tableFieldFormats, setTableFieldFormats] = useState<Record<string, Record<string, string>>>({})
  const [tableFieldAutoFill, setTableFieldAutoFill] = useState<Record<string, Record<string, boolean>>>({})
  const [selectedOwner, setSelectedOwner] = useState<TemplateOwner>('engineering')
  const [templateCode, setTemplateCode] = useState<string>('')

  const currentBO = mockBusinessObjects.find(bo => bo.objectCode === selectedBOCode)
  const baseTemplate = baseTemplateId ? mockTemplates.find(t => t.id === baseTemplateId) : null

  const generateTemplateCode = () => {
    const companyCode = '001001'
    const serialNumber = String(Math.floor(Math.random() * 900000) + 100000)
    return `TMP-${companyCode}-${serialNumber}`
  }

  const handleResetFromBO = () => {
    if (!selectedBOCode || !currentBO) return
    
    if (!templateId && !templateCode) {
      setTemplateCode(generateTemplateCode())
    }
    
    const boFields = currentBO.fields.filter(f => !f.isSystemControl && f.isRequired)
    const initialConfigs: TemplateFieldConfig[] = boFields
      .map(f => ({ 
        fieldCode: f.fieldCode, 
        defaultValue: '',
        isAutoFill: false,
        fillFormat: f.fieldType === 'date' ? 'YYYY-MM-DD' : (f.fieldType === 'text' ? `最大${f.maxLength || 100}字符` : getFieldFormat(f)),
        example: getFieldExample(f)
      }))
    setFieldConfigs(initialConfigs)
    setIncludedFields(boFields.map(f => f.fieldCode))
    
    const initialDetailRows: Record<string, TemplateDetailRow[]> = {}
    setDetailTableRows(initialDetailRows)
    setIncludedTables([])
    setTableFields({})
  }

  useEffect(() => {
    if (templateId) {
      const template = mockTemplates.find(t => t.id === templateId)
      if (template) {
        setTemplateName(template.templateName)
        setTemplateRemark(template.remark || '')
        setSelectedBOCode('project_apply')
      }
    }
  }, [templateId])

  useEffect(() => {
    if (selectedBOCode && currentBO && !baseTemplateId) {
      handleResetFromBO()
    }
  }, [selectedBOCode, currentBO])

  useEffect(() => {
    if (baseTemplateId && baseTemplate) {
      setTemplateName(baseTemplate.templateName + ' (副本)')
      setTemplateRemark(baseTemplate.remark || '')
      setSelectedSequenceRule(baseTemplate.sequenceRuleCode || '')
      
      if (baseTemplate.businessObjectCode) {
        setSelectedBOCode(baseTemplate.businessObjectCode)
        
        setTimeout(() => {
          if (baseTemplate.fieldConfigs && baseTemplate.fieldConfigs.length > 0) {
            setFieldConfigs(baseTemplate.fieldConfigs)
            setIncludedFields(baseTemplate.fieldConfigs.map(f => f.fieldCode))
          } else {
            handleResetFromBO()
          }
          
          if (baseTemplate.detailTableConfigs && baseTemplate.detailTableConfigs.length > 0) {
            const detailRows: Record<string, TemplateDetailRow[]> = {}
            baseTemplate.detailTableConfigs.forEach(tableConfig => {
              detailRows[tableConfig.tableCode] = tableConfig.rows.map(row => ({
                ...row,
                rowId: `row-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
              }))
            })
            setDetailTableRows(detailRows)
          }
        }, 0)
      }
    }
  }, [baseTemplateId, baseTemplate])

  const createNewDetailRow = (fields: FieldMeta[]): TemplateDetailRow => {
    return {
      rowId: `row-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      fields: fields.map(f => ({ fieldCode: f.fieldCode, defaultValue: '' }))
    }
  }

  const handleFieldChange = (fieldCode: string, value: string | number | boolean | null) => {
    setFieldConfigs(prev => prev.map(c => 
      c.fieldCode === fieldCode ? { ...c, defaultValue: value } : c
    ))
  }

  const handleDetailFieldChange = (tableCode: string, rowId: string, fieldCode: string, value: string | number | boolean | null) => {
    setDetailTableRows(prev => ({
      ...prev,
      [tableCode]: prev[tableCode]?.map(row => 
        row.rowId === rowId 
          ? { ...row, fields: row.fields.map(f => 
              f.fieldCode === fieldCode ? { ...f, defaultValue: value } : f
            )}
          : row
      ) || []
    }))
  }

  const handleDeleteDetailRow = (tableCode: string, rowId: string) => {
    setDetailTableRows(prev => ({
      ...prev,
      [tableCode]: prev[tableCode]?.filter(row => row.rowId !== rowId) || []
    }))
  }

  const handleAddTable = () => {
    const newTableCode = `table_${Date.now()}`
    setIncludedTables(prev => [...prev, newTableCode])
    setTableFields(prev => ({ ...prev, [newTableCode]: [] }))
    setExpandedTables(prev => ({ ...prev, [newTableCode]: true }))
    setTableCustomNames(prev => ({ ...prev, [newTableCode]: `明细表${prev.length + 1}` }))
    setTableSequenceRules(prev => ({ ...prev, [newTableCode]: '' }))
    setDetailTableRows(prev => ({
      ...prev,
      [newTableCode]: [{ rowId: `row-${Date.now()}`, fields: [] }]
    }))
  }

  const handleRemoveTable = (tableCode: string) => {
    setIncludedTables(prev => prev.filter(t => t !== tableCode))
    setTableFields(prev => {
      const newFields = { ...prev }
      delete newFields[tableCode]
      return newFields
    })
    setDetailTableRows(prev => {
      const newRows = { ...prev }
      delete newRows[tableCode]
      return newRows
    })
    setTableCustomNames(prev => {
      const newNames = { ...prev }
      delete newNames[tableCode]
      return newNames
    })
    setTableSequenceRules(prev => {
      const newRules = { ...prev }
      delete newRules[tableCode]
      return newRules
    })
  }

  const handleAddTableField = (tableCode: string, fieldCode: string) => {
    if (tableFields[tableCode]?.includes(fieldCode)) return
    setTableFields(prev => ({
      ...prev,
      [tableCode]: [...(prev[tableCode] || []), fieldCode]
    }))
    const tableMeta = currentBO?.detailTables?.find(t => t.tableCode === tableCode)
    if (tableMeta) {
      const field = tableMeta.fields.find(f => f.fieldCode === fieldCode)
      if (field && (detailTableRows[tableCode]?.length || 0) === 0) {
        setDetailTableRows(prev => ({
          ...prev,
          [tableCode]: [{ rowId: `row-${Date.now()}`, fields: [{ fieldCode, defaultValue: '' }] }]
        }))
      } else if (field) {
        setDetailTableRows(prev => ({
          ...prev,
          [tableCode]: prev[tableCode]?.map(row => ({
            ...row,
            fields: [...row.fields, { fieldCode, defaultValue: '' }]
          })) || []
        }))
      }
    }
  }

  const handleRemoveTableField = (tableCode: string, fieldCode: string) => {
    setTableFields(prev => ({
      ...prev,
      [tableCode]: prev[tableCode]?.filter(f => f !== fieldCode) || []
    }))
    setDetailTableRows(prev => ({
      ...prev,
      [tableCode]: prev[tableCode]?.map(row => ({
        ...row,
        fields: row.fields.filter(f => f.fieldCode !== fieldCode)
      })) || []
    }))
  }

  const handleOpenTableFieldModal = (tableCode: string) => {
    setSelectedTableCode(tableCode)
    setShowAddTableFieldModal(true)
  }

  const handleToggleField = (fieldCode: string) => {
    setIncludedFields(prev => {
      if (prev.includes(fieldCode)) {
        return prev.filter(f => f !== fieldCode)
      }
      return [...prev, fieldCode]
    })
  }

  const handleAddFieldFromBO = (fieldCode: string) => {
    if (includedFields.includes(fieldCode)) return
    
    const fieldMeta = currentBO?.fields.find(f => f.fieldCode === fieldCode)
    if (!fieldMeta) return
    
    const newField: TemplateFieldConfig = {
      fieldCode: fieldCode,
      defaultValue: '',
      isAutoFill: false,
      fillFormat: '',
      example: getFieldExample(fieldMeta)
    }
    setFieldConfigs(prev => [...prev, newField])
    setIncludedFields(prev => [...prev, fieldCode])
    setShowAddFieldModal(false)
  }

  const handleRemoveField = (fieldCode: string) => {
    const field = currentBO?.fields.find(f => f.fieldCode === fieldCode)
    if (field?.isRequired) return
    setFieldConfigs(prev => prev.filter(f => f.fieldCode !== fieldCode))
    setIncludedFields(prev => prev.filter(f => f !== fieldCode))
  }

  const getFieldExample = (field: FieldMeta): string => {
    switch (field.fieldType) {
      case 'text':
        return '如：项目A'
      case 'number':
        return field.decimalPlaces === 0 ? '如：100' : '如：100.00'
      case 'select':
        return field.enumOptions?.map(o => o.label).join('、') || ''
      case 'date':
        return '如：2026-01-01'
      case 'boolean':
        return '是/否'
      case 'search':
        return '点击搜索选择'
      default:
        return ''
    }
  }

  const getFieldFormat = (field: FieldMeta): string => {
    switch (field.fieldType) {
      case 'text':
        return field.maxLength ? `最大${field.maxLength}字符` : '无限制'
      case 'number':
        return field.decimalPlaces === 0 ? '整数' : `保留${field.decimalPlaces}位小数`
      case 'select':
        return '单选'
      case 'date':
        return 'YYYY-MM-DD'
      case 'boolean':
        return '布尔值'
      case 'search':
        return '引用选择'
      default:
        return ''
    }
  }

  const handleSelectBaseTemplate = (templateId: string) => {
    setBaseTemplateId(templateId)
    setShowBaseTemplateModal(false)
  }

  const handleClearBaseTemplate = () => {
    setBaseTemplateId(null)
    setTemplateName('')
    setTemplateRemark('')
    setSelectedSequenceRule('')
    if (selectedBOCode && currentBO) {
      handleResetFromBO()
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!selectedBOCode) {
      newErrors['businessObject'] = '请选择业务对象'
    }
    
    if (!templateName.trim()) {
      newErrors['templateName'] = '请输入模板名称'
    } else if (templateName.length > 50) {
      newErrors['templateName'] = '模板名称不能超过50个字符'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveDraft = () => {
    if (validateForm()) {
      alert('模板已暂存为草稿')
    }
  }

  const handleSubmit = () => {
    if (validateForm()) {
      alert('模板已提交，等待审批')
    }
  }

  const handleSelectSequenceRule = (ruleCode: string) => {
    setSelectedSequenceRule(ruleCode)
    setShowSequenceRuleModal(false)
  }

  const toggleTableExpand = (tableCode: string) => {
    setExpandedTables(prev => ({ ...prev, [tableCode]: !prev[tableCode] }))
  }

  const isCustomField = (fieldCode: string): boolean => {
    return !currentBO?.fields.find(f => f.fieldCode === fieldCode)
  }

  const getFieldMeta = (fieldCode: string): FieldMeta | undefined => {
    return currentBO?.fields.find(f => f.fieldCode === fieldCode)
  }

  const FieldInput = ({ fieldCode, value, onChange }: { 
    fieldCode: string; 
    value: string | number | boolean | null; 
    onChange: (value: string | number | boolean | null) => void 
  }) => {
    const field = getFieldMeta(fieldCode)
    
    if (isCustomField(fieldCode)) {
      return (
        <input
          type="text"
          value={String(value || '')}
          onChange={(e) => onChange(e.target.value)}
          placeholder="自定义字段值"
          className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      )
    }

    if (!field) return null
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      if (field.fieldType === 'number') {
        onChange(e.target.value ? parseFloat(e.target.value) : null)
      } else if (field.fieldType === 'boolean') {
        onChange((e.target as HTMLInputElement).checked)
      } else {
        onChange(e.target.value)
      }
    }

    const handleSearchClick = () => {
      setSearchFieldMeta(field)
      setSearchModalOpen(true)
    }

    switch (field.fieldType) {
      case 'text':
        return (
          <input
            type="text"
            value={String(value || '')}
            onChange={handleChange}
            maxLength={field.maxLength}
            placeholder={`请输入${field.fieldName}`}
            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        )
      case 'number':
        return (
          <input
            type="number"
            value={typeof value === 'number' ? value : ''}
            onChange={handleChange}
            step={field.decimalPlaces === 0 ? '1' : `0.${'1'.repeat(field.decimalPlaces || 2)}`}
            placeholder={`请输入${field.fieldName}`}
            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        )
      case 'select':
        return (
          <select
            value={String(value || '')}
            onChange={handleChange}
            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          >
            <option value="">请选择{field.fieldName}</option>
            {field.enumOptions?.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        )
      case 'date':
        return (
          <input
            type="date"
            value={String(value || '')}
            onChange={handleChange}
            className="w-full px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        )
      case 'boolean':
        return (
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={value === true}
              onChange={(e) => onChange(e.target.checked)}
              className="w-4 h-4 text-blue-600 border-gray-200 rounded focus:ring-blue-500"
            />
            <span className="ml-2 text-sm text-gray-600">{value ? '是' : '否'}</span>
          </label>
        )
      case 'search':
        return (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={String(value || '')}
              onChange={handleChange}
              placeholder={`请搜索${field.fieldName}`}
              className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              readOnly
              onClick={handleSearchClick}
            />
            <button
              onClick={handleSearchClick}
              className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
            >
              <Search size={16} />
            </button>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 p-1.5 rounded-lg transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {templateId ? '编辑模板' : '新增模板'}
            </h1>
            <p className="text-gray-500 mt-1">
              {templateId ? '修改模板基本信息和字段默认值' : '创建新的业务单据模板'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSaveDraft}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Save size={18} />
            暂存
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Send size={18} />
            提交
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">基本信息</h2>
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                业务对象 <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <select
                  value={selectedBOCode}
                  onChange={(e) => setSelectedBOCode(e.target.value)}
                  className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.businessObject ? 'border-red-300' : 'border-gray-200'
                  }`}
                >
                  <option value="">请选择业务对象</option>
                  {mockBusinessObjects.map(bo => (
                    <option key={bo.objectCode} value={bo.objectCode}>
                      {bo.objectName} (v{bo.version})
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleResetFromBO}
                  disabled={!selectedBOCode}
                  className="px-3 py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="从业务对象重新加载字段"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
              {errors.businessObject && (
                <p className="mt-1 text-sm text-red-500">{errors.businessObject}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                基于模板迭代
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={baseTemplate?.templateName || '不基于已有模板'}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
                />
                <button
                  onClick={() => setShowBaseTemplateModal(true)}
                  className="px-3 py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  <GitBranch size={16} />
                </button>
                {baseTemplateId && (
                  <button
                    onClick={handleClearBaseTemplate}
                    className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                模板编码
              </label>
              <input
                type="text"
                value={templateCode}
                readOnly
                placeholder="选择业务对象后自动生成"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                模板名称 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                maxLength={50}
                placeholder="请输入模板名称"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.templateName ? 'border-red-300' : 'border-gray-200'
                }`}
              />
              {errors.templateName && (
                <p className="mt-1 text-sm text-red-500">{errors.templateName}</p>
              )}
              <p className="mt-1 text-xs text-gray-400">1-50个字符</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                模板归属 <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedOwner}
                onChange={(e) => setSelectedOwner(e.target.value as TemplateOwner)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries(ownerLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                序列规则引用
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={selectedSequenceRule ? mockSequenceRules.find(r => r.ruleCode === selectedSequenceRule)?.ruleName || '' : '不引用'}
                  readOnly
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
                />
                <button
                  onClick={() => setShowSequenceRuleModal(true)}
                  className="px-3 py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  选择规则
                </button>
              </div>
              <p className="mt-1 text-xs text-gray-400">选择是否引用统一序列生成器规则</p>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                模板备注
              </label>
              <textarea
                value={templateRemark}
                onChange={(e) => setTemplateRemark(e.target.value)}
                rows={3}
                placeholder="请输入模板备注说明（可选）"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>
        </div>

        {currentBO && (
          <>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {currentBO.objectName} - 字段配置
                </h2>
                <button
                  onClick={() => setShowAddFieldModal(true)}
                  className="flex items-center gap-1 text-sm text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Plus size={16} />
                  新增字段
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-8"></th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-24">字段名称</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-20">控件类型</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600 w-16">是否必填</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600 w-20">是否自动填写</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-24">默认值</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-28">填写格式</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-28">字段示例</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600 w-12"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {includedFields.map(fieldCode => {
                      const field = currentBO.fields.find(f => f.fieldCode === fieldCode)
                      const config = fieldConfigs.find(c => c.fieldCode === fieldCode)
                      
                      if (!field) return null
                      
                      return (
                        <tr key={fieldCode} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="w-4 h-4 rounded border-2 bg-blue-600 border-blue-600 flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded" />
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900 text-sm">{field.fieldName}</div>
                            <div className="text-xs text-gray-500 font-mono">{field.fieldCode}</div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            {field.fieldType === 'text' && '文本'}
                            {field.fieldType === 'number' && '数字'}
                            {field.fieldType === 'select' && '下拉选择'}
                            {field.fieldType === 'date' && '日期'}
                            {field.fieldType === 'boolean' && '布尔'}
                            {field.fieldType === 'search' && '搜索选择'}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className={`text-sm ${field.isRequired ? 'text-red-500' : 'text-gray-500'}`}>
                              {field.isRequired ? '是' : '否'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            <label className="inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={config?.isAutoFill || false}
                                onChange={(e) => {
                                  setFieldConfigs(prev => prev.map(c => 
                                    c.fieldCode === fieldCode ? { ...c, isAutoFill: e.target.checked } : c
                                  ))
                                }}
                                className="w-4 h-4 text-blue-600 border-gray-200 rounded focus:ring-blue-500"
                              />
                            </label>
                          </td>
                          <td className="px-4 py-3">
                            <FieldInput
                              fieldCode={field.fieldCode}
                              value={config?.defaultValue ?? ''}
                              onChange={(value) => handleFieldChange(fieldCode, value)}
                            />
                          </td>
                          <td className="px-4 py-3">
                            {field.fieldType === 'date' ? (
                              <select
                                value={config?.fillFormat || 'YYYY-MM-DD'}
                                onChange={(e) => {
                                  setFieldConfigs(prev => prev.map(c => 
                                    c.fieldCode === fieldCode ? { ...c, fillFormat: e.target.value } : c
                                  ))
                                }}
                                className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                <option value="YYYY年MM月DD日">YYYY年MM月DD日</option>
                                <option value="YYYY-MM-DD HH:mm:ss">YYYY-MM-DD HH:mm:ss</option>
                              </select>
                            ) : field.fieldType === 'number' ? (
                              <select
                                value={config?.fillFormat || (field.decimalPlaces === 0 ? '整数' : `保留${field.decimalPlaces}位小数`)}
                                onChange={(e) => {
                                  setFieldConfigs(prev => prev.map(c => 
                                    c.fieldCode === fieldCode ? { ...c, fillFormat: e.target.value } : c
                                  ))
                                }}
                                className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="整数">整数</option>
                                <option value="保留1位小数">保留1位小数</option>
                                <option value="保留2位小数">保留2位小数</option>
                                <option value="保留3位小数">保留3位小数</option>
                                <option value="保留4位小数">保留4位小数</option>
                              </select>
                            ) : field.fieldType === 'text' ? (
                              <select
                                value={config?.fillFormat || `最大${field.maxLength || 100}字符`}
                                onChange={(e) => {
                                  setFieldConfigs(prev => prev.map(c => 
                                    c.fieldCode === fieldCode ? { ...c, fillFormat: e.target.value } : c
                                  ))
                                }}
                                className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                              >
                                <option value="最大50字符">最大50字符</option>
                                <option value="最大100字符">最大100字符</option>
                                <option value="最大200字符">最大200字符</option>
                                <option value="最大500字符">最大500字符</option>
                                <option value="无限制">无限制</option>
                              </select>
                            ) : (
                              <span className="text-sm text-gray-500">
                                {config?.fillFormat || getFieldFormat(field)}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">
                            {field.fieldType === 'date' ? (
                              config?.fillFormat === 'YYYY-MM-DD' ? '如：2026-01-01' :
                              config?.fillFormat === 'MM/DD/YYYY' ? '如：01/01/2026' :
                              config?.fillFormat === 'DD/MM/YYYY' ? '如：01/01/2026' :
                              config?.fillFormat === 'YYYY年MM月DD日' ? '如：2026年01月01日' :
                              '如：2026-01-01 12:00:00'
                            ) : field.fieldType === 'number' ? (
                              config?.fillFormat === '整数' ? '如：100' :
                              config?.fillFormat === '保留1位小数' ? '如：100.0' :
                              config?.fillFormat === '保留2位小数' ? '如：100.00' :
                              config?.fillFormat === '保留3位小数' ? '如：100.000' :
                              '如：100.0000'
                            ) : (
                              config?.example || getFieldExample(field)
                            )}
                          </td>
                          <td className="px-4 py-3">
                            {field.isRequired ? (
                              <span className="text-xs text-gray-400 px-2 py-1 bg-gray-100 rounded">必填</span>
                            ) : (
                              <button
                                onClick={() => handleRemoveField(fieldCode)}
                                className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors"
                                title="删除字段"
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              {includedFields.length === 0 && (
                <div className="p-8 text-center bg-gray-50 rounded-lg mt-2">
                  <div className="text-gray-400 mb-2">暂无字段配置</div>
                  <p className="text-gray-500 text-sm">点击上方"新增字段"按钮添加字段</p>
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">明细表配置</h2>
                <button
                  onClick={() => handleAddTable()}
                  className="flex items-center gap-1 text-sm text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <Plus size={16} />
                  添加明细表
                </button>
              </div>

              {includedTables.length === 0 ? (
                <div className="p-8 text-center bg-gray-50 rounded-lg">
                  <div className="text-gray-400 mb-2">暂无明细表配置</div>
                  <p className="text-gray-500 text-sm">点击上方"添加明细表"按钮添加明细表</p>
                </div>
              ) : (
                includedTables.map(tableCode => (
                  <div key={tableCode} className="p-4 border border-gray-200 rounded-lg mb-3">
                    <div className="flex items-center justify-between mb-4">
                      <button
                        onClick={() => toggleTableExpand(tableCode)}
                        className="flex items-center gap-2 text-left"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={tableCustomNames[tableCode] || `明细表${includedTables.indexOf(tableCode) + 1}`}
                            onChange={(e) => setTableCustomNames(prev => ({ ...prev, [tableCode]: e.target.value }))}
                            className="text-base font-semibold text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none px-1 py-0.5 transition-colors"
                            placeholder="输入明细表名称"
                          />
                          <span className="text-gray-400"> - 明细表</span>
                        </div>
                        {expandedTables[tableCode] ? (
                          <ChevronUp size={18} className="text-gray-400" />
                        ) : (
                          <ChevronDown size={18} className="text-gray-400" />
                        )}
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenTableFieldModal(tableCode)}
                          className="flex items-center gap-1 text-xs text-blue-600 hover:bg-blue-50 px-2 py-1 rounded transition-colors"
                        >
                          <Plus size={14} />
                          添加字段
                        </button>
                        <button
                          onClick={() => handleRemoveTable(tableCode)}
                          className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-1 rounded transition-colors"
                          title="删除明细表"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>

                    {expandedTables[tableCode] && (
                      <div className="mt-2">
                        <div className="flex items-center gap-2 mb-4">
                          <label className="text-sm text-gray-600">序列规则引用：</label>
                          <select
                            value={tableSequenceRules[tableCode] || ''}
                            onChange={(e) => setTableSequenceRules(prev => ({ ...prev, [tableCode]: e.target.value }))}
                            className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">不引用序列规则</option>
                            {mockSequenceRules.map(rule => (
                              <option key={rule.ruleCode} value={rule.ruleCode}>
                                {rule.ruleName} ({rule.ruleCode})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="border border-gray-200 rounded-lg overflow-hidden">
                          <table className="w-full">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-8"></th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-24">字段名称</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-20">控件类型</th>
                                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600 w-16">是否必填</th>
                                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-600 w-20">是否自动填写</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-32">默认值</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-24">填写格式</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600 w-28">字段示例</th>
                                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-600 w-12"></th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                              {(tableFields[tableCode] || []).map(fieldCode => {
                                const field = currentBO.fields.find(f => f.fieldCode === fieldCode)
                                if (!field) return null
                                return (
                                  <tr key={fieldCode} className="hover:bg-gray-50">
                                    <td className="px-4 py-3">
                                      <div className="w-4 h-4 rounded border-2 bg-blue-600 border-blue-600 flex items-center justify-center">
                                        <div className="w-2 h-2 bg-white rounded" />
                                      </div>
                                    </td>
                                    <td className="px-4 py-3">
                                      <div className="font-medium text-gray-900 text-sm">{field.fieldName}</div>
                                      <div className="text-xs text-gray-500 font-mono">{field.fieldCode}</div>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-500">
                                      {field.fieldType === 'text' && '文本'}
                                      {field.fieldType === 'number' && '数字'}
                                      {field.fieldType === 'select' && '下拉选择'}
                                      {field.fieldType === 'date' && '日期'}
                                      {field.fieldType === 'boolean' && '布尔'}
                                      {field.fieldType === 'search' && '搜索选择'}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                      <span className={`text-sm ${field.isRequired ? 'text-red-500' : 'text-gray-500'}`}>
                                        {field.isRequired ? '是' : '否'}
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                      <input
                                        type="checkbox"
                                        checked={tableFieldAutoFill[tableCode]?.[fieldCode] || false}
                                        onChange={(e) => {
                                          setTableFieldAutoFill(prev => ({
                                            ...prev,
                                            [tableCode]: {
                                              ...prev[tableCode],
                                              [fieldCode]: e.target.checked
                                            }
                                          }))
                                        }}
                                        className="w-4 h-4 text-blue-600 border-gray-200 rounded focus:ring-blue-500"
                                      />
                                    </td>
                                    <td className="px-4 py-3">
                                      <FieldInput
                                        fieldCode={field.fieldCode}
                                        value={''}
                                        onChange={(value) => {}}
                                      />
                                    </td>
                                    <td className="px-4 py-3">
                                      {field.fieldType === 'date' ? (
                                        <select
                                          value={tableFieldFormats[tableCode]?.[fieldCode] || 'YYYY-MM-DD'}
                                          onChange={(e) => {
                                            setTableFieldFormats(prev => ({
                                              ...prev,
                                              [tableCode]: {
                                                ...prev[tableCode],
                                                [fieldCode]: e.target.value
                                              }
                                            }))
                                          }}
                                          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                          <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                          <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                          <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                          <option value="YYYY年MM月DD日">YYYY年MM月DD日</option>
                                          <option value="YYYY-MM-DD HH:mm:ss">YYYY-MM-DD HH:mm:ss</option>
                                        </select>
                                      ) : field.fieldType === 'number' ? (
                                        <select
                                          value={tableFieldFormats[tableCode]?.[fieldCode] || (field.decimalPlaces === 0 ? '整数' : `保留${field.decimalPlaces}位小数`)}
                                          onChange={(e) => {
                                            setTableFieldFormats(prev => ({
                                              ...prev,
                                              [tableCode]: {
                                                ...prev[tableCode],
                                                [fieldCode]: e.target.value
                                              }
                                            }))
                                          }}
                                          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                          <option value="整数">整数</option>
                                          <option value="保留1位小数">保留1位小数</option>
                                          <option value="保留2位小数">保留2位小数</option>
                                          <option value="保留3位小数">保留3位小数</option>
                                          <option value="保留4位小数">保留4位小数</option>
                                        </select>
                                      ) : field.fieldType === 'text' ? (
                                        <select
                                          value={tableFieldFormats[tableCode]?.[fieldCode] || `最大${field.maxLength || 100}字符`}
                                          onChange={(e) => {
                                            setTableFieldFormats(prev => ({
                                              ...prev,
                                              [tableCode]: {
                                                ...prev[tableCode],
                                                [fieldCode]: e.target.value
                                              }
                                            }))
                                          }}
                                          className="w-full px-2 py-1 border border-gray-200 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                          <option value="最大50字符">最大50字符</option>
                                          <option value="最大100字符">最大100字符</option>
                                          <option value="最大200字符">最大200字符</option>
                                          <option value="最大500字符">最大500字符</option>
                                          <option value="无限制">无限制</option>
                                        </select>
                                      ) : (
                                        <span className="text-sm text-gray-500">
                                          {tableFieldFormats[tableCode]?.[fieldCode] || getFieldFormat(field)}
                                        </span>
                                      )}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-500">
                                      {field.fieldType === 'date' ? (
                                        tableFieldFormats[tableCode]?.[fieldCode] === 'YYYY-MM-DD' ? '如：2026-01-01' :
                                        tableFieldFormats[tableCode]?.[fieldCode] === 'MM/DD/YYYY' ? '如：01/01/2026' :
                                        tableFieldFormats[tableCode]?.[fieldCode] === 'DD/MM/YYYY' ? '如：01/01/2026' :
                                        tableFieldFormats[tableCode]?.[fieldCode] === 'YYYY年MM月DD日' ? '如：2026年01月01日' :
                                        '如：2026-01-01 12:00:00'
                                      ) : field.fieldType === 'number' ? (
                                        tableFieldFormats[tableCode]?.[fieldCode] === '整数' ? '如：100' :
                                        tableFieldFormats[tableCode]?.[fieldCode] === '保留1位小数' ? '如：100.0' :
                                        tableFieldFormats[tableCode]?.[fieldCode] === '保留2位小数' ? '如：100.00' :
                                        tableFieldFormats[tableCode]?.[fieldCode] === '保留3位小数' ? '如：100.000' :
                                        '如：100.0000'
                                      ) : (
                                        getFieldExample(field)
                                      )}
                                    </td>
                                    <td className="px-4 py-3">
                                      <button
                                        onClick={() => handleRemoveTableField(tableCode, fieldCode)}
                                        className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors"
                                        title="删除字段"
                                      >
                                        <Trash2 size={16} />
                                      </button>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                        {(tableFields[tableCode] || []).length === 0 && (
                          <div className="mt-3 p-4 text-center bg-gray-50 rounded-lg">
                            <div className="text-gray-400 text-sm">暂无字段配置</div>
                            <p className="text-gray-500 text-xs mt-1">点击上方"添加字段"按钮添加字段</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {!currentBO && (
          <div className="p-12 text-center">
            <div className="text-gray-400 mb-2">请先选择业务对象</div>
            <p className="text-gray-500 text-sm">选择业务对象后，系统将自动加载字段配置</p>
          </div>
        )}
      </div>

      {showSequenceRuleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-lg w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">选择序列规则</h2>
              <button
                onClick={() => setShowSequenceRuleModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-2 max-h-80 overflow-y-auto">
              <button
                onClick={() => handleSelectSequenceRule('')}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                  !selectedSequenceRule ? 'bg-blue-50 border-blue-200' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-gray-900">不引用</div>
                <div className="text-sm text-gray-500 mt-0.5">不启用自动编号生成</div>
              </button>
              {mockSequenceRules.map(rule => (
                <button
                  key={rule.ruleCode}
                  onClick={() => handleSelectSequenceRule(rule.ruleCode)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                    selectedSequenceRule === rule.ruleCode ? 'bg-blue-50 border-blue-200' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{rule.ruleName}</span>
                    <span className="text-sm text-gray-400 font-mono">{rule.ruleCode}</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-0.5">
                    格式: <span className="font-mono">{rule.pattern}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5">{rule.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {showBaseTemplateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">选择基础模板</h2>
              <button
                onClick={() => setShowBaseTemplateModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="space-y-2">
              <button
                onClick={() => { setBaseTemplateId(null); setShowBaseTemplateModal(false); }}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                  !baseTemplateId ? 'bg-blue-50 border-blue-200' : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-gray-900">不基于已有模板</div>
                <div className="text-sm text-gray-500 mt-0.5">从头开始创建新模板</div>
              </button>
              {mockTemplates.map(template => (
                <button
                  key={template.id}
                  onClick={() => handleSelectBaseTemplate(template.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                    baseTemplateId === template.id ? 'bg-blue-50 border-blue-200' : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900">{template.templateName}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      template.status === 'enabled' ? 'bg-green-100 text-green-800' :
                      template.status === 'disabled' ? 'bg-gray-100 text-gray-500' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {template.status === 'enabled' ? '已启用' : template.status === 'disabled' ? '已停用' : '草稿'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 mt-0.5 font-mono">{template.templateCode}</div>
                  <div className="text-xs text-gray-400 mt-0.5">业务对象: {template.businessObject}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {showAddFieldModal && currentBO && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">新增字段</h2>
              <button
                onClick={() => setShowAddFieldModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="text-sm font-medium text-blue-800">业务对象</div>
              <div className="text-lg font-semibold text-blue-900 mt-1">{currentBO.objectName}</div>
              <div className="text-xs text-blue-600 mt-1 font-mono">{currentBO.objectCode}</div>
            </div>

            <div className="text-sm text-gray-500 mb-4">
              以下字段来自业务对象配置，只能从这些字段中选择添加
            </div>
            
            <div className="space-y-2">
              {currentBO.fields.filter(f => !f.isSystemControl && !includedFields.includes(f.fieldCode)).map(field => (
                <button
                  key={field.fieldCode}
                  onClick={() => handleAddFieldFromBO(field.fieldCode)}
                  className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-gray-900">{field.fieldName}</span>
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                        {field.fieldType === 'text' && '文本'}
                        {field.fieldType === 'number' && '数字'}
                        {field.fieldType === 'select' && '下拉选择'}
                        {field.fieldType === 'date' && '日期'}
                        {field.fieldType === 'boolean' && '布尔'}
                        {field.fieldType === 'search' && '搜索选择'}
                      </span>
                    </div>
                    {field.isRequired && (
                      <span className="text-xs text-red-500">必填</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 mt-1 font-mono">{field.fieldCode}</div>
                </button>
              ))}
              
              {currentBO.fields.filter(f => !f.isSystemControl && !includedFields.includes(f.fieldCode)).length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  <div className="text-gray-500">所有可用字段已添加</div>
                  <p className="text-sm mt-1">当前业务对象下没有可添加的新字段</p>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setShowAddFieldModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddTableFieldModal && currentBO && selectedTableCode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-lg w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">添加明细表字段</h2>
              <button
                onClick={() => { setShowAddTableFieldModal(false); setSelectedTableCode(null); }}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="text-sm font-medium text-blue-800">明细表</div>
              <div className="text-lg font-semibold text-blue-900 mt-1">
                {tableCustomNames[selectedTableCode] || `明细表${includedTables.indexOf(selectedTableCode) + 1}`}
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-4">
              以下字段来自业务对象配置，添加后仅用于当前明细表
            </div>
            
            <div className="space-y-2">
              {currentBO.fields.filter(f => !f.isSystemControl && !tableFields[selectedTableCode]?.includes(f.fieldCode)).map(field => (
                <button
                  key={field.fieldCode}
                  onClick={() => {
                    handleAddTableField(selectedTableCode!, field.fieldCode)
                  }}
                  className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-gray-900">{field.fieldName}</span>
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                        {field.fieldType === 'text' && '文本'}
                        {field.fieldType === 'number' && '数字'}
                        {field.fieldType === 'select' && '下拉选择'}
                        {field.fieldType === 'date' && '日期'}
                        {field.fieldType === 'boolean' && '布尔'}
                        {field.fieldType === 'search' && '搜索选择'}
                      </span>
                    </div>
                    {field.isRequired && (
                      <span className="text-xs text-red-500">必填</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500 mt-1 font-mono">{field.fieldCode}</div>
                </button>
              ))}
              
              {currentBO.fields.filter(f => !f.isSystemControl && !tableFields[selectedTableCode]?.includes(f.fieldCode)).length === 0 && (
                <div className="text-center py-8 text-gray-400">
                  <div className="text-gray-500">所有可用字段已添加</div>
                  <p className="text-sm mt-1">当前业务对象下没有可添加的新字段</p>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => { setShowAddTableFieldModal(false); setSelectedTableCode(null); }}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {searchModalOpen && searchFieldMeta && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">选择{searchFieldMeta.fieldName}</h2>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            
            <div className="relative mb-4">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder={`搜索${searchFieldMeta.fieldName}...`}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="space-y-2 max-h-60 overflow-y-auto mb-4">
              {[
                { id: '1', name: '张三' },
                { id: '2', name: '李四' },
                { id: '3', name: '王五' },
                { id: '4', name: '赵六' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    handleFieldChange(searchFieldMeta.fieldCode, item.name)
                    setSearchModalOpen(false)
                    setSearchValue('')
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 rounded transition-colors"
                >
                  {item.name}
                </button>
              ))}
            </div>
            
            <div className="flex justify-end">
              <button
                onClick={() => setSearchModalOpen(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
