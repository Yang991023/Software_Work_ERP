export type TemplateStatus = 'draft' | 'in_approval' | 'enabled' | 'disabled'

export type TemplateOwner = 
  | 'system_management'
  | 'basic_data_service'
  | 'development_center'
  | 'accounts_payable'
  | 'purchase_order'
  | 'cost_accounting'
  | 'sub_ledger'
  | 'general_ledger'
  | 'engineering'
  | 'asset'
  | 'revenue'
  | 'settlement'
  | 'accounts_receivable'
  | 'command_dispatch'
  | 'operations'

export interface Template {
  id: string
  templateCode: string
  templateName: string
  businessObject: string
  businessObjectCode: string
  templateOwner: TemplateOwner
  creator: string
  createTime: string
  status: TemplateStatus
  remark?: string
  sequenceRuleCode?: string
  fieldConfigs?: TemplateFieldConfig[]
  detailTableConfigs?: TemplateDetailTableConfig[]
}

export interface FieldMeta {
  fieldCode: string
  fieldName: string
  fieldType: 'text' | 'number' | 'select' | 'date' | 'search' | 'boolean'
  isRequired: boolean
  maxLength?: number
  decimalPlaces?: number
  enumOptions?: { label: string; value: string }[]
  isSystemControl: boolean
  dictGroupCode?: string
}

export interface DetailTableMeta {
  tableName: string
  tableCode: string
  fields: FieldMeta[]
}

export interface BusinessObjectMeta {
  objectCode: string
  objectName: string
  version: string
  fields: FieldMeta[]
  detailTables?: DetailTableMeta[]
}

export interface TemplateFieldConfig {
  fieldCode: string
  defaultValue?: string | number | boolean | null
  isAutoFill?: boolean
  fillFormat?: string
  example?: string
}

export interface TemplateDetailRow {
  rowId: string
  fields: TemplateFieldConfig[]
}

export interface TemplateDetailTableConfig {
  tableCode: string
  rows: TemplateDetailRow[]
}

export interface TemplateConfig {
  templateId: string
  fieldConfigs: TemplateFieldConfig[]
  detailTableConfigs?: TemplateDetailTableConfig[]
}

export interface SequenceRule {
  ruleCode: string
  ruleName: string
  pattern: string
  description: string
}
