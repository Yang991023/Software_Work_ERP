export interface ProcessNode {
  id: string;
  type: 'initiator' | 'approval' | 'end';
  name: string;
  config?: ApprovalConfig;
}

export interface ApprovalConfig {
  type: 'specified' | 'superior' | 'selfSelect';
  approvers?: string[];
  needAccountSet?: boolean;
}

export interface ProcessLine {
  from: string;
  to: string;
}

export interface Flow {
  id: string;
  flowCode: string;
  flowName: string;
  flowBelong: 'asset' | 'engineering' | 'receivable' | 'gateway';
  flowType: 'contract' | 'payment';
  description?: string;
  approvalMethod: 'custom' | 'simple';
  pagePath?: string;
  status: 'enabled' | 'disabled' | 'draft' | 'published';
  creator: string;
  createTime: string;
  nodes: ProcessNode[];
  lines: ProcessLine[];
}

export interface FlowFormData {
  flowCode?: string;
  flowName: string;
  flowBelong: 'asset' | 'engineering' | 'receivable' | 'gateway';
  flowType: 'contract' | 'payment';
  description?: string;
  approvalMethod: 'custom' | 'simple';
  pagePath?: string;
}

export const FLOW_BELONG_OPTIONS = [
  { value: 'asset', label: '资产' },
  { value: 'engineering', label: '工程' },
  { value: 'receivable', label: '应收' },
  { value: 'gateway', label: '基础底座-网关' },
] as const;

export const FLOW_TYPE_OPTIONS = [
  { value: 'contract', label: '合同管理' },
  { value: 'payment', label: '付款管理' },
] as const;

export const FLOW_STATUS_OPTIONS = [
  { value: 'all', label: '全部' },
  { value: 'enabled', label: '启用' },
  { value: 'disabled', label: '停用' },
] as const;
