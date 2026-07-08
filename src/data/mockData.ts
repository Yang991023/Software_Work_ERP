import { Template, BusinessObjectMeta, SequenceRule } from '../types/template'

export const mockTemplates: Template[] = [
  {
    id: '1',
    templateCode: 'TMP-000001-000001',
    templateName: '省公司ICT项目标准模板',
    businessObject: '项目申请单',
    businessObjectCode: 'project_apply',
    templateOwner: 'engineering',
    creator: '张三',
    createTime: '2026-06-10 14:30:00',
    status: 'enabled',
    remark: '适用于全省ICT类立项项目',
    sequenceRuleCode: 'SEQ-PROJ',
    fieldConfigs: [
      { fieldCode: 'projectName', defaultValue: '' },
      { fieldCode: 'projectType', defaultValue: 'ict' },
      { fieldCode: 'department', defaultValue: '' },
      { fieldCode: 'budgetAmount', defaultValue: 0 },
      { fieldCode: 'startDate', defaultValue: '' },
      { fieldCode: 'endDate', defaultValue: '' },
      { fieldCode: 'priority', defaultValue: 'medium' },
      { fieldCode: 'isUrgent', defaultValue: false },
      { fieldCode: 'description', defaultValue: '' }
    ],
    detailTableConfigs: [
      {
        tableCode: 'project_members',
        rows: [
          {
            rowId: 'row-1',
            fields: [
              { fieldCode: 'memberName', defaultValue: '' },
              { fieldCode: 'role', defaultValue: 'manager' },
              { fieldCode: 'workload', defaultValue: 10 }
            ]
          }
        ]
      }
    ]
  },
  {
    id: '2',
    templateCode: 'TMP-000001-000002',
    templateName: '采购申请标准模板',
    businessObject: '采购申请单',
    businessObjectCode: 'purchase_apply',
    templateOwner: 'purchase_order',
    creator: '李四',
    createTime: '2026-06-09 09:15:00',
    status: 'enabled',
    sequenceRuleCode: 'SEQ-PUR',
    fieldConfigs: [
      { fieldCode: 'purchaseName', defaultValue: '' },
      { fieldCode: 'purchaseType', defaultValue: 'equipment' },
      { fieldCode: 'vendor', defaultValue: '' },
      { fieldCode: 'totalAmount', defaultValue: 0 },
      { fieldCode: 'applyDate', defaultValue: '' }
    ]
  },
  {
    id: '3',
    templateCode: 'TMP-000001-000003',
    templateName: '差旅费报销模板',
    businessObject: '费用报销单',
    businessObjectCode: 'expense_report',
    templateOwner: 'cost_accounting',
    creator: '王五',
    createTime: '2026-06-08 16:45:00',
    status: 'draft',
    remark: '待完善',
    fieldConfigs: [
      { fieldCode: 'reportName', defaultValue: '' },
      { fieldCode: 'expenseType', defaultValue: 'travel' },
      { fieldCode: 'applicant', defaultValue: '' },
      { fieldCode: 'totalAmount', defaultValue: 0 },
      { fieldCode: 'reportDate', defaultValue: '' }
    ]
  },
  {
    id: '4',
    templateCode: 'TMP-000001-000004',
    templateName: '办公用品领用模板',
    businessObject: '领用单',
    businessObjectCode: 'expense_report',
    templateOwner: 'basic_data_service',
    creator: '赵六',
    createTime: '2026-06-07 11:20:00',
    status: 'disabled'
  },
  {
    id: '5',
    templateCode: 'TMP-000001-000005',
    templateName: '销售合同标准模板',
    businessObject: '销售合同',
    businessObjectCode: 'project_apply',
    templateOwner: 'revenue',
    creator: '钱七',
    createTime: '2026-06-06 13:50:00',
    status: 'enabled',
    fieldConfigs: [
      { fieldCode: 'projectName', defaultValue: '' },
      { fieldCode: 'projectType', defaultValue: 'infrastructure' },
      { fieldCode: 'department', defaultValue: '' },
      { fieldCode: 'budgetAmount', defaultValue: 0 },
      { fieldCode: 'startDate', defaultValue: '' },
      { fieldCode: 'endDate', defaultValue: '' },
      { fieldCode: 'priority', defaultValue: 'high' },
      { fieldCode: 'isUrgent', defaultValue: true },
      { fieldCode: 'description', defaultValue: '' }
    ]
  }
]

export const mockBusinessObjects: BusinessObjectMeta[] = [
  {
    objectCode: 'project_apply',
    objectName: '项目申请单',
    version: 'V1.0',
    fields: [
      { fieldCode: 'projectName', fieldName: '项目名称', fieldType: 'text', isRequired: true, maxLength: 100, isSystemControl: false },
      { fieldCode: 'projectCode', fieldName: '项目编号', fieldType: 'text', isRequired: false, maxLength: 50, isSystemControl: true },
      { fieldCode: 'projectType', fieldName: '项目类型', fieldType: 'select', isRequired: true, enumOptions: [
        { label: 'ICT项目', value: 'ict' },
        { label: '基建项目', value: 'infrastructure' },
        { label: '运维项目', value: 'operation' }
      ], isSystemControl: false },
      { fieldCode: 'department', fieldName: '所属部门', fieldType: 'search', isRequired: true, isSystemControl: false },
      { fieldCode: 'budgetAmount', fieldName: '预算金额', fieldType: 'number', isRequired: true, decimalPlaces: 2, isSystemControl: false },
      { fieldCode: 'startDate', fieldName: '开始日期', fieldType: 'date', isRequired: true, isSystemControl: false },
      { fieldCode: 'endDate', fieldName: '结束日期', fieldType: 'date', isRequired: true, isSystemControl: false },
      { fieldCode: 'priority', fieldName: '优先级', fieldType: 'select', isRequired: false, enumOptions: [
        { label: '高', value: 'high' },
        { label: '中', value: 'medium' },
        { label: '低', value: 'low' }
      ], isSystemControl: false },
      { fieldCode: 'isUrgent', fieldName: '是否紧急', fieldType: 'boolean', isRequired: false, isSystemControl: false },
      { fieldCode: 'description', fieldName: '项目描述', fieldType: 'text', isRequired: false, maxLength: 500, isSystemControl: false }
    ],
    detailTables: [
      {
        tableName: '项目成员信息',
        tableCode: 'project_members',
        fields: [
          { fieldCode: 'memberName', fieldName: '成员姓名', fieldType: 'search', isRequired: true, isSystemControl: false },
          { fieldCode: 'role', fieldName: '角色', fieldType: 'select', isRequired: true, enumOptions: [
            { label: '项目经理', value: 'manager' },
            { label: '技术负责人', value: 'tech_lead' },
            { label: '开发人员', value: 'developer' },
            { label: '测试人员', value: 'tester' }
          ], isSystemControl: false },
          { fieldCode: 'workload', fieldName: '工作量(人天)', fieldType: 'number', isRequired: true, decimalPlaces: 0, isSystemControl: false }
        ]
      },
      {
        tableName: '项目附加信息',
        tableCode: 'project_additional',
        fields: [
          { fieldCode: 'category', fieldName: '分类', fieldType: 'select', isRequired: false, enumOptions: [
            { label: '新建', value: 'new' },
            { label: '改造', value: 'renovation' },
            { label: '升级', value: 'upgrade' }
          ], isSystemControl: false },
          { fieldCode: 'source', fieldName: '项目来源', fieldType: 'text', isRequired: false, maxLength: 100, isSystemControl: false }
        ]
      }
    ]
  },
  {
    objectCode: 'purchase_apply',
    objectName: '采购申请单',
    version: 'V1.0',
    fields: [
      { fieldCode: 'purchaseName', fieldName: '采购名称', fieldType: 'text', isRequired: true, maxLength: 100, isSystemControl: false },
      { fieldCode: 'purchaseCode', fieldName: '采购编号', fieldType: 'text', isRequired: false, maxLength: 50, isSystemControl: true },
      { fieldCode: 'purchaseType', fieldName: '采购类型', fieldType: 'select', isRequired: true, enumOptions: [
        { label: '设备采购', value: 'equipment' },
        { label: '服务采购', value: 'service' },
        { label: '材料采购', value: 'material' }
      ], isSystemControl: false },
      { fieldCode: 'vendor', fieldName: '供应商', fieldType: 'search', isRequired: true, isSystemControl: false },
      { fieldCode: 'totalAmount', fieldName: '总金额', fieldType: 'number', isRequired: true, decimalPlaces: 2, isSystemControl: false },
      { fieldCode: 'applyDate', fieldName: '申请日期', fieldType: 'date', isRequired: true, isSystemControl: false }
    ],
    detailTables: [
      {
        tableName: '采购明细',
        tableCode: 'purchase_items',
        fields: [
          { fieldCode: 'itemName', fieldName: '物品名称', fieldType: 'text', isRequired: true, maxLength: 100, isSystemControl: false },
          { fieldCode: 'specification', fieldName: '规格型号', fieldType: 'text', isRequired: false, maxLength: 50, isSystemControl: false },
          { fieldCode: 'quantity', fieldName: '数量', fieldType: 'number', isRequired: true, decimalPlaces: 0, isSystemControl: false },
          { fieldCode: 'unit', fieldName: '单位', fieldType: 'select', isRequired: true, enumOptions: [
            { label: '台', value: 'unit' },
            { label: '件', value: 'piece' },
            { label: '套', value: 'set' },
            { label: '个', value: 'item' }
          ], isSystemControl: false },
          { fieldCode: 'unitPrice', fieldName: '单价', fieldType: 'number', isRequired: true, decimalPlaces: 2, isSystemControl: false }
        ]
      }
    ]
  },
  {
    objectCode: 'expense_report',
    objectName: '费用报销单',
    version: 'V1.0',
    fields: [
      { fieldCode: 'reportName', fieldName: '报销名称', fieldType: 'text', isRequired: true, maxLength: 100, isSystemControl: false },
      { fieldCode: 'reportCode', fieldName: '报销编号', fieldType: 'text', isRequired: false, maxLength: 50, isSystemControl: true },
      { fieldCode: 'expenseType', fieldName: '费用类型', fieldType: 'select', isRequired: true, enumOptions: [
        { label: '差旅费', value: 'travel' },
        { label: '招待费', value: 'entertainment' },
        { label: '办公费', value: 'office' },
        { label: '其他', value: 'other' }
      ], isSystemControl: false },
      { fieldCode: 'applicant', fieldName: '申请人', fieldType: 'search', isRequired: true, isSystemControl: false },
      { fieldCode: 'totalAmount', fieldName: '总金额', fieldType: 'number', isRequired: true, decimalPlaces: 2, isSystemControl: false },
      { fieldCode: 'reportDate', fieldName: '报销日期', fieldType: 'date', isRequired: true, isSystemControl: false }
    ],
    detailTables: [
      {
        tableName: '费用明细',
        tableCode: 'expense_items',
        fields: [
          { fieldCode: 'expenseDate', fieldName: '费用日期', fieldType: 'date', isRequired: true, isSystemControl: false },
          { fieldCode: 'description', fieldName: '费用说明', fieldType: 'text', isRequired: true, maxLength: 200, isSystemControl: false },
          { fieldCode: 'amount', fieldName: '金额', fieldType: 'number', isRequired: true, decimalPlaces: 2, isSystemControl: false }
        ]
      }
    ]
  }
]

export const mockSequenceRules: SequenceRule[] = [
  {
    ruleCode: 'SEQ-PROJ',
    ruleName: '项目编号规则',
    pattern: 'PROJ-{YYYYMM}-{0000}',
    description: '项目编号自动生成规则，格式为PROJ-年月-四位流水号'
  },
  {
    ruleCode: 'SEQ-PUR',
    ruleName: '采购编号规则',
    pattern: 'PUR-{DEPT}-{00000}',
    description: '采购编号自动生成规则，格式为PUR-部门编码-五位流水号'
  },
  {
    ruleCode: 'SEQ-TMP',
    ruleName: '模板编号规则',
    pattern: 'TMP-{COMPANY}-{000000}',
    description: '模板编号自动生成规则，格式为TMP-公司段-六位流水号'
  }
]

export const businessObjectOptions = mockBusinessObjects.map(bo => ({
  label: bo.objectName,
  value: bo.objectCode
}))

export const statusOptions = [
  { label: '全部', value: 'all' },
  { label: '草稿', value: 'draft' },
  { label: '已启用', value: 'enabled' },
  { label: '已停用', value: 'disabled' }
]
