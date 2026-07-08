import { useState, useRef } from 'react'
import { Plus, Edit, Trash2, Search, X, ChevronDown, ChevronUp, Save, Send, Trash, Upload, FileJson, Check, AlertCircle } from 'lucide-react'
import { BusinessObjectMeta, FieldMeta } from '../types/template'

interface TemplateConfigProps {
  onNavigate: (page: 'list' | 'design' | 'config') => void
}

type ControlType = 'text' | 'number' | 'select' | 'date' | 'search' | 'boolean'
type FieldType = 'string' | 'number' | 'date' | 'boolean' | 'reference'

const controlTypeOptions = [
  { value: 'text', label: '文本框' },
  { value: 'number', label: '数字输入框' },
  { value: 'select', label: '下拉框' },
  { value: 'date', label: '日期选择器' },
  { value: 'search', label: '搜索选择框' },
  { value: 'boolean', label: '复选框' },
]

const fieldTypeOptions = [
  { value: 'string', label: '字符串' },
  { value: 'number', label: '数字' },
  { value: 'date', label: '日期' },
  { value: 'boolean', label: '布尔值' },
  { value: 'reference', label: '引用' },
]

export function TemplateConfig({ onNavigate }: TemplateConfigProps) {
  const [searchKey, setSearchKey] = useState('')
  const [businessObjects, setBusinessObjects] = useState<BusinessObjectMeta[]>([
    {
      objectCode: 'project_apply',
      objectName: '项目申请单',
      version: 'V1.0',
      fields: [
        { fieldCode: 'projectName', fieldName: '项目名称', fieldType: 'text', isRequired: true, maxLength: 100, isSystemControl: false },
        { fieldCode: 'projectType', fieldName: '项目类型', fieldType: 'select', isRequired: true, enumOptions: [
          { label: 'ICT项目', value: 'ict' },
          { label: '基建项目', value: 'infrastructure' },
          { label: '运维项目', value: 'operation' }
        ], isSystemControl: false },
        { fieldCode: 'department', fieldName: '所属部门', fieldType: 'search', isRequired: true, isSystemControl: false },
        { fieldCode: 'budgetAmount', fieldName: '预算金额', fieldType: 'number', isRequired: true, decimalPlaces: 2, isSystemControl: false },
        { fieldCode: 'startDate', fieldName: '开始日期', fieldType: 'date', isRequired: true, isSystemControl: false },
      ]
    },
    {
      objectCode: 'purchase_apply',
      objectName: '采购申请单',
      version: 'V1.0',
      fields: [
        { fieldCode: 'purchaseName', fieldName: '采购名称', fieldType: 'text', isRequired: true, maxLength: 100, isSystemControl: false },
        { fieldCode: 'purchaseType', fieldName: '采购类型', fieldType: 'select', isRequired: true, enumOptions: [
          { label: '设备采购', value: 'equipment' },
          { label: '服务采购', value: 'service' },
          { label: '材料采购', value: 'material' }
        ], isSystemControl: false },
        { fieldCode: 'vendor', fieldName: '供应商', fieldType: 'search', isRequired: true, isSystemControl: false },
      ]
    }
  ])
  const [selectedBO, setSelectedBO] = useState<string>('project_apply')
  const [expandedFields, setExpandedFields] = useState<Record<string, boolean>>({})
  const [showBOModal, setShowBOModal] = useState(false)
  const [showFieldModal, setShowFieldModal] = useState(false)
  const [editingField, setEditingField] = useState<FieldMeta | null>(null)
  const [confirmDeleteBO, setConfirmDeleteBO] = useState<string | null>(null)
  const [confirmDeleteField, setConfirmDeleteField] = useState<{ boCode: string; fieldCode: string } | null>(null)
  const [showImportModal, setShowImportModal] = useState(false)
  const [importJson, setImportJson] = useState('')
  const [importResult, setImportResult] = useState<{ success: boolean; message: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [newBO, setNewBO] = useState({
    objectCode: '',
    objectName: '',
    version: 'V1.0'
  })
  
  const [newField, setNewField] = useState({
    fieldCode: '',
    fieldName: '',
    fieldType: 'text' as ControlType,
    dataType: 'string' as FieldType,
    isRequired: false,
    maxLength: 0,
    decimalPlaces: 0,
    enumOptions: [] as { label: string; value: string }[],
    dictGroupCode: ''
  })

  const currentBO = businessObjects.find(bo => bo.objectCode === selectedBO)

  const toggleFieldExpand = (fieldCode: string) => {
    setExpandedFields(prev => ({ ...prev, [fieldCode]: !prev[fieldCode] }))
  }

  const handleAddBO = () => {
    if (!newBO.objectCode || !newBO.objectName) {
      alert('请填写业务对象编码和名称')
      return
    }
    setBusinessObjects(prev => [...prev, {
      objectCode: newBO.objectCode,
      objectName: newBO.objectName,
      version: newBO.version,
      fields: []
    }])
    setShowBOModal(false)
    setNewBO({ objectCode: '', objectName: '', version: 'V1.0' })
  }

  const handleDeleteBO = (objectCode: string) => {
    setBusinessObjects(prev => prev.filter(bo => bo.objectCode !== objectCode))
    if (selectedBO === objectCode) {
      setSelectedBO(businessObjects.find(b => b.objectCode !== objectCode)?.objectCode || '')
    }
    setConfirmDeleteBO(null)
  }

  const mockDictData: Record<string, { label: string; value: string }[]> = {
    'DEPT_TYPE': [
      { label: '研发部', value: 'R&D' },
      { label: '财务部', value: 'FINANCE' },
      { label: '市场部', value: 'MARKETING' },
      { label: '人力资源部', value: 'HR' }
    ],
    'PROJECT_TYPE': [
      { label: 'ICT项目', value: 'ICT' },
      { label: '基建项目', value: 'INFRA' },
      { label: '运维项目', value: 'OPS' }
    ],
    'PRIORITY': [
      { label: '高', value: 'HIGH' },
      { label: '中', value: 'MEDIUM' },
      { label: '低', value: 'LOW' }
    ]
  }

  const handleAddField = () => {
    if (!newField.fieldCode || !newField.fieldName) {
      alert('请填写字段编码和名称')
      return
    }

    let enumOptions = undefined
    if (newField.fieldType === 'select') {
      if (newField.dictGroupCode) {
        enumOptions = mockDictData[newField.dictGroupCode] || []
      } else {
        enumOptions = newField.enumOptions.filter(opt => opt.label && opt.value)
        if (enumOptions.length === 0) {
          alert('请填写可选值或引用字典组编码')
          return
        }
      }
    }
    
    const fieldMeta: FieldMeta = {
      fieldCode: newField.fieldCode,
      fieldName: newField.fieldName,
      fieldType: newField.fieldType,
      isRequired: newField.isRequired,
      isSystemControl: false,
      maxLength: newField.fieldType === 'text' && newField.maxLength > 0 ? newField.maxLength : undefined,
      decimalPlaces: newField.fieldType === 'number' && newField.decimalPlaces >= 0 ? newField.decimalPlaces : undefined,
      enumOptions,
      dictGroupCode: newField.dictGroupCode || undefined
    }

    setBusinessObjects(prev => prev.map(bo => 
      bo.objectCode === selectedBO 
        ? { ...bo, fields: [...bo.fields, fieldMeta] }
        : bo
    ))
    setShowFieldModal(false)
    resetNewField()
  }

  const resetNewField = () => {
    setNewField({
      fieldCode: '',
      fieldName: '',
      fieldType: 'text',
      dataType: 'string',
      isRequired: false,
      maxLength: 0,
      decimalPlaces: 0,
      enumOptions: [],
      dictGroupCode: ''
    })
  }

  const handleEditField = (field: FieldMeta) => {
    setEditingField(field)
    setNewField({
      fieldCode: field.fieldCode,
      fieldName: field.fieldName,
      fieldType: field.fieldType,
      dataType: field.fieldType === 'number' ? 'number' : field.fieldType === 'date' ? 'date' : field.fieldType === 'boolean' ? 'boolean' : 'string',
      isRequired: field.isRequired,
      maxLength: field.maxLength || 0,
      decimalPlaces: field.decimalPlaces || 0,
      enumOptions: field.enumOptions || [],
      dictGroupCode: field.dictGroupCode || ''
    })
    setShowFieldModal(true)
  }

  const handleSaveField = () => {
    if (!editingField) return
    
    const updatedField: FieldMeta = {
      ...editingField,
      fieldName: newField.fieldName,
      fieldType: newField.fieldType,
      isRequired: newField.isRequired,
      maxLength: newField.fieldType === 'text' ? newField.maxLength : undefined,
      decimalPlaces: newField.fieldType === 'number' ? newField.decimalPlaces : undefined,
      enumOptions: newField.fieldType === 'select' ? newField.enumOptions.filter(opt => opt.label && opt.value) : undefined
    }

    setBusinessObjects(prev => prev.map(bo => 
      bo.objectCode === selectedBO 
        ? { ...bo, fields: bo.fields.map(f => f.fieldCode === editingField.fieldCode ? updatedField : f) }
        : bo
    ))
    setShowFieldModal(false)
    setEditingField(null)
    resetNewField()
  }

  const handleDeleteField = (boCode: string, fieldCode: string) => {
    setBusinessObjects(prev => prev.map(bo => 
      bo.objectCode === boCode 
        ? { ...bo, fields: bo.fields.filter(f => f.fieldCode !== fieldCode) }
        : bo
    ))
    setConfirmDeleteField(null)
  }

  const addEnumOption = () => {
    setNewField(prev => ({
      ...prev,
      enumOptions: [...prev.enumOptions, { label: '', value: '' }]
    }))
  }

  const updateEnumOption = (index: number, key: 'label' | 'value', value: string) => {
    setNewField(prev => ({
      ...prev,
      enumOptions: prev.enumOptions.map((opt, i) => 
        i === index ? { ...opt, [key]: value } : opt
      )
    }))
  }

  const removeEnumOption = (index: number) => {
    setNewField(prev => ({
      ...prev,
      enumOptions: prev.enumOptions.filter((_, i) => i !== index)
    }))
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const content = event.target?.result as string
        setImportJson(content)
        setImportResult(null)
      }
      reader.readAsText(file)
    }
  }

  const handleImport = () => {
    if (!importJson.trim()) {
      setImportResult({ success: false, message: '请输入或上传JSON数据' })
      return
    }
    
    try {
      const importedData = JSON.parse(importJson)
      
      if (!Array.isArray(importedData)) {
        setImportResult({ success: false, message: 'JSON格式错误：应为业务对象数组' })
        return
      }
      
      const validObjects: BusinessObjectMeta[] = []
      const errors: string[] = []
      
      importedData.forEach((item: any, index: number) => {
        if (!item.objectCode || !item.objectName) {
          errors.push(`第${index + 1}个业务对象缺少编码或名称`)
          return
        }
        
        const existingBO = businessObjects.find(bo => bo.objectCode === item.objectCode)
        if (existingBO) {
          errors.push(`业务对象"${item.objectCode}"已存在，将跳过`)
          return
        }
        
        const fields: FieldMeta[] = []
        if (item.fields && Array.isArray(item.fields)) {
          item.fields.forEach((field: any, fIndex: number) => {
            if (!field.fieldCode || !field.fieldName) {
              errors.push(`第${index + 1}个业务对象的第${fIndex + 1}个字段缺少编码或名称`)
              return
            }
            
            fields.push({
              fieldCode: field.fieldCode,
              fieldName: field.fieldName,
              fieldType: field.fieldType || 'text',
              isRequired: field.isRequired || false,
              isSystemControl: field.isSystemControl || false,
              maxLength: field.maxLength,
              decimalPlaces: field.decimalPlaces,
              enumOptions: field.enumOptions
            })
          })
        }
        
        validObjects.push({
          objectCode: item.objectCode,
          objectName: item.objectName,
          version: item.version || 'V1.0',
          fields
        })
      })
      
      if (validObjects.length > 0) {
        setBusinessObjects(prev => [...prev, ...validObjects])
        setImportResult({ 
          success: true, 
          message: `成功导入${validObjects.length}个业务对象${errors.length > 0 ? `，${errors.length}个跳过` : ''}${errors.length > 0 ? `\n${errors.join('\n')}` : ''}` 
        })
        setImportJson('')
      } else {
        setImportResult({ success: false, message: '没有可导入的有效业务对象\n' + errors.join('\n') })
      }
    } catch (error) {
      setImportResult({ success: false, message: 'JSON解析失败：' + (error as Error).message })
    }
  }

  const handleExport = () => {
    const exportData = JSON.stringify(businessObjects, null, 2)
    const blob = new Blob([exportData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `business_objects_export_${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleClearJson = () => {
    setImportJson('')
    setImportResult(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const getSampleJson = () => {
    return JSON.stringify([
      {
        "objectCode": "example_apply",
        "objectName": "示例申请单",
        "version": "V1.0",
        "fields": [
          {
            "fieldCode": "exampleName",
            "fieldName": "示例名称",
            "fieldType": "text",
            "isRequired": true,
            "maxLength": 100
          },
          {
            "fieldCode": "exampleType",
            "fieldName": "示例类型",
            "fieldType": "select",
            "isRequired": true,
            "enumOptions": [
              { "label": "类型A", "value": "type_a" },
              { "label": "类型B", "value": "type_b" }
            ]
          },
          {
            "fieldCode": "exampleAmount",
            "fieldName": "金额",
            "fieldType": "number",
            "isRequired": false,
            "decimalPlaces": 2
          }
        ]
      }
    ], null, 2)
  }

  const loadSampleJson = () => {
    setImportJson(getSampleJson())
    setImportResult(null)
  }

  const filteredBOs = businessObjects.filter(bo => 
    bo.objectName.toLowerCase().includes(searchKey.toLowerCase()) ||
    bo.objectCode.toLowerCase().includes(searchKey.toLowerCase())
  )

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">模板配置</h1>
          <p className="text-gray-500 mt-1">管理业务对象及其字段配置信息</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowImportModal(true)}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors shadow-sm"
          >
            <Upload size={18} />
            导入配置
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <FileJson size={18} />
            导出配置
          </button>
          <button
            onClick={() => setShowBOModal(true)}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors shadow-sm"
          >
            <Plus size={18} />
            新增业务对象
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="col-span-1 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-100">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="搜索业务对象..."
                value={searchKey}
                onChange={(e) => setSearchKey(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>
          <div className="p-2 overflow-y-auto max-h-[calc(100vh-200px)]">
            {filteredBOs.map(bo => (
              <div 
                key={bo.objectCode}
                onClick={() => setSelectedBO(bo.objectCode)}
                className={`p-3 rounded-lg cursor-pointer transition-colors mb-1 ${
                  selectedBO === bo.objectCode 
                    ? 'bg-blue-50 border border-blue-200' 
                    : 'hover:bg-gray-50 border border-transparent'
                }`}
              >
                <div className="font-medium text-gray-900 text-sm">{bo.objectName}</div>
                <div className="text-xs text-gray-500 mt-0.5 font-mono">{bo.objectCode}</div>
                <div className="text-xs text-gray-400 mt-0.5">v{bo.version}</div>
              </div>
            ))}
            {filteredBOs.length === 0 && (
              <div className="p-8 text-center text-gray-400 text-sm">暂无业务对象</div>
            )}
          </div>
        </div>

        <div className="col-span-3 bg-white rounded-xl shadow-sm border border-gray-200">
          {currentBO ? (
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{currentBO.objectName}</h2>
                  <p className="text-sm text-gray-500 font-mono mt-0.5">{currentBO.objectCode} - v{currentBO.version}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setConfirmDeleteBO(currentBO.objectCode)}
                    className="flex items-center gap-1 text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors text-sm"
                  >
                    <Trash2 size={14} />
                    删除
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-medium text-gray-900">字段列表</h3>
                  <button
                    onClick={() => {
                      setEditingField(null)
                      setShowFieldModal(true)
                    }}
                    className="flex items-center gap-1 text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors text-sm"
                  >
                    <Plus size={14} />
                    新增字段
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">字段名称</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">字段编码</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">控件类型</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">数据类型</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">是否必填</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {currentBO.fields.map(field => (
                        <tr key={field.fieldCode} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="text-sm font-medium text-gray-900">{field.fieldName}</span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="text-sm text-gray-500 font-mono">{field.fieldCode}</span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">
                              {controlTypeOptions.find(opt => opt.value === field.fieldType)?.label || field.fieldType}
                            </span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className="text-sm text-gray-700">
                              {field.fieldType === 'number' ? '数字' : field.fieldType === 'date' ? '日期' : field.fieldType === 'boolean' ? '布尔值' : '字符串'}
                            </span>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {field.isRequired ? (
                              <span className="px-2 py-0.5 bg-red-50 text-red-600 rounded text-xs">是</span>
                            ) : (
                              <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">否</span>
                            )}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => handleEditField(field)}
                                className="text-gray-600 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded transition-colors"
                                title="编辑"
                              >
                                <Edit size={16} />
                              </button>
                              <button
                                onClick={() => setConfirmDeleteField({ boCode: currentBO.objectCode, fieldCode: field.fieldCode })}
                                className="text-gray-600 hover:text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors"
                                title="删除"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {currentBO.fields.length === 0 && (
                    <div className="p-8 text-center bg-gray-50 rounded-lg">
                      <div className="text-gray-400 mb-2">暂无字段配置</div>
                      <p className="text-gray-500 text-sm">点击上方按钮添加字段</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center">
              <div className="text-gray-400 mb-2">请选择业务对象</div>
              <p className="text-gray-500 text-sm">从左侧列表中选择一个业务对象进行配置</p>
            </div>
          )}
        </div>
      </div>

      {showBOModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">新增业务对象</h2>
              <button
                onClick={() => setShowBOModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">业务对象编码 *</label>
                <input
                  type="text"
                  value={newBO.objectCode}
                  onChange={(e) => setNewBO(prev => ({ ...prev, objectCode: e.target.value }))}
                  placeholder="如: project_apply"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">业务对象名称 *</label>
                <input
                  type="text"
                  value={newBO.objectName}
                  onChange={(e) => setNewBO(prev => ({ ...prev, objectName: e.target.value }))}
                  placeholder="如: 项目申请单"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">版本号</label>
                <input
                  type="text"
                  value={newBO.version}
                  onChange={(e) => setNewBO(prev => ({ ...prev, version: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowBOModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleAddBO}
                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}

      {showFieldModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">{editingField ? '编辑字段' : '新增字段'}</h2>
              <button
                onClick={() => { setShowFieldModal(false); setEditingField(null); }}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">字段编码 *</label>
                  <input
                    type="text"
                    value={newField.fieldCode}
                    onChange={(e) => setNewField(prev => ({ ...prev, fieldCode: e.target.value }))}
                    disabled={!!editingField}
                    placeholder="如: projectName"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono disabled:bg-gray-100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">字段名称 *</label>
                  <input
                    type="text"
                    value={newField.fieldName}
                    onChange={(e) => setNewField(prev => ({ ...prev, fieldName: e.target.value }))}
                    placeholder="如: 项目名称"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">控件类型</label>
                  <select
                    value={newField.fieldType}
                    onChange={(e) => setNewField(prev => ({ ...prev, fieldType: e.target.value as ControlType }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {controlTypeOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">数据类型</label>
                  <select
                    value={newField.dataType}
                    onChange={(e) => setNewField(prev => ({ ...prev, dataType: e.target.value as FieldType }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {fieldTypeOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newField.isRequired}
                    onChange={(e) => setNewField(prev => ({ ...prev, isRequired: e.target.checked }))}
                    className="w-4 h-4 text-blue-600 border-gray-200 rounded focus:ring-blue-500"
                  />
                  <label className="text-sm font-medium text-gray-700">是否必填</label>
                </div>
                {newField.fieldType === 'text' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">最大长度</label>
                    <input
                      type="number"
                      value={newField.maxLength}
                      onChange={(e) => setNewField(prev => ({ ...prev, maxLength: parseInt(e.target.value) || 100 }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}
                {newField.fieldType === 'number' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">小数位数</label>
                    <input
                      type="number"
                      value={newField.decimalPlaces}
                      onChange={(e) => setNewField(prev => ({ ...prev, decimalPlaces: parseInt(e.target.value) || 2 }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                )}
              </div>
              {newField.fieldType === 'select' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">字典组编码（可选）</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={newField.dictGroupCode}
                        onChange={(e) => setNewField(prev => ({ ...prev, dictGroupCode: e.target.value.trim() }))}
                        placeholder="输入字典组编码引用字典，如: DEPT_TYPE"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono"
                      />
                      {newField.dictGroupCode && mockDictData[newField.dictGroupCode] && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 text-xs">✓ 已匹配</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">自定义可选值</label>
                      <button
                        onClick={addEnumOption}
                        disabled={!!newField.dictGroupCode}
                        className={`flex items-center gap-1 px-2 py-1 rounded transition-colors text-sm ${
                          newField.dictGroupCode 
                            ? 'text-gray-400 bg-gray-100 cursor-not-allowed' 
                            : 'text-blue-600 hover:bg-blue-50'
                        }`}
                      >
                        <Plus size={14} />
                        添加
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">提示: 填写字典组编码后将引用字典数据，自定义值将被忽略</p>
                    <div className="space-y-2">
                      {newField.enumOptions.map((opt, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <span className="text-sm text-gray-500 w-6">{index + 1}.</span>
                          <input
                            type="text"
                            value={opt.label}
                            onChange={(e) => updateEnumOption(index, 'label', e.target.value)}
                            placeholder="显示标签"
                            disabled={!!newField.dictGroupCode}
                            className={`flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${
                              newField.dictGroupCode ? 'bg-gray-100 cursor-not-allowed' : ''
                            }`}
                          />
                          <span className="text-gray-400">-&gt;</span>
                          <input
                            type="text"
                            value={opt.value}
                            onChange={(e) => updateEnumOption(index, 'value', e.target.value)}
                            placeholder="值"
                            disabled={!!newField.dictGroupCode}
                            className={`flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-mono ${
                              newField.dictGroupCode ? 'bg-gray-100 cursor-not-allowed' : ''
                            }`}
                          />
                          <button
                            onClick={() => removeEnumOption(index)}
                            disabled={!!newField.dictGroupCode}
                            className={`p-1 rounded transition-colors ${
                              newField.dictGroupCode 
                                ? 'text-gray-300' 
                                : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
                            }`}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => { setShowFieldModal(false); setEditingField(null); }}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={editingField ? handleSaveField : handleAddField}
                className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
              >
                {editingField ? '保存' : '确定'}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDeleteBO && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mx-4">
            <div className="text-lg font-medium text-gray-900 mb-2">确认删除业务对象</div>
            <p className="text-gray-600 mb-6">确定要删除此业务对象吗？此操作将删除所有关联的字段配置。</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDeleteBO(null)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => handleDeleteBO(confirmDeleteBO)}
                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDeleteField && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mx-4">
            <div className="text-lg font-medium text-gray-900 mb-2">确认删除字段</div>
            <p className="text-gray-600 mb-6">确定要删除此字段吗？此操作不可恢复。</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDeleteField(null)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => handleDeleteField(confirmDeleteField.boCode, confirmDeleteField.fieldCode)}
                className="px-4 py-2 bg-red-600 text-white hover:bg-red-700 rounded-lg transition-colors"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}

      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">导入业务对象配置</h2>
              <button
                onClick={() => setShowImportModal(false)}
                className="p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="flex-1 flex items-center justify-center gap-3 px-6 py-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors">
                  <Upload size={24} className="text-gray-400" />
                  <span className="text-sm text-gray-600">点击或拖拽上传 JSON 文件</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
                <button
                  onClick={loadSampleJson}
                  className="px-4 py-2 text-sm text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  加载示例
                </button>
                <button
                  onClick={handleClearJson}
                  className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  清空
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">JSON 数据</label>
                <textarea
                  value={importJson}
                  onChange={(e) => {
                    setImportJson(e.target.value)
                    setImportResult(null)
                  }}
                  rows={12}
                  placeholder='请输入业务对象配置的JSON数据，格式如下：
[
  {
    "objectCode": "xxx",
    "objectName": "xxx",
    "version": "V1.0",
    "fields": [
      {
        "fieldCode": "xxx",
        "fieldName": "xxx",
        "fieldType": "text|number|select|date|search|boolean",
        "isRequired": true/false,
        "maxLength": 100,
        "decimalPlaces": 2,
        "enumOptions": [
          {"label": "选项1", "value": "v1"}
        ]
      }
    ]
  }
]'
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
                />
              </div>

              {importResult && (
                <div className={`p-4 rounded-lg ${
                  importResult.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                }`}>
                  <div className="flex items-start gap-3">
                    {importResult.success ? (
                      <Check size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                    )}
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                      {importResult.message}
                    </pre>
                  </div>
                </div>
              )}

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm font-medium text-blue-800 mb-2">导入说明</div>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• 支持导入业务对象配置，包括字段定义和可选值</li>
                  <li>• 已存在的业务对象（按 objectCode 判断）将被跳过</li>
                  <li>• 仅支持 JSON 格式文件，编码为 UTF-8</li>
                  <li>• 字段类型支持：text、number、select、date、search、boolean</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                关闭
              </button>
              <button
                onClick={handleImport}
                className="px-6 py-2 bg-purple-600 text-white hover:bg-purple-700 rounded-lg transition-colors"
              >
                执行导入
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
