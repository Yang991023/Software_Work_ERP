import { create } from 'zustand';
import { Flow, FlowFormData, ProcessNode, ProcessLine } from '../types/flow';

const generateFlowCode = (): string => {
  return `FLOW_${Date.now().toString(36).toUpperCase()}`;
};

const generateNodeId = (): string => {
  return `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const mockFlows: Flow[] = [
  {
    id: '1',
    flowCode: 'FLOW_AAC_AMC_SubmitM',
    flowName: '资产合并流程审批',
    flowBelong: 'asset',
    flowType: 'contract',
    description: '资产合并审批流程',
    approvalMethod: 'custom',
    pagePath: '/asset/merge?instance_code={instance_code}&business_id={business_id}',
    status: 'enabled',
    creator: 'meimang',
    createTime: '2026-06-25',
    nodes: [
      { id: 'node1', type: 'initiator', name: '所有人' },
      { id: 'node2', type: 'approval', name: '资产管理员', config: { type: 'specified', approvers: ['user1'] } },
      { id: 'node3', type: 'end', name: '流程结束' },
    ],
    lines: [{ from: 'node1', to: 'node2' }, { from: 'node2', to: 'node3' }],
  },
  {
    id: '2',
    flowCode: 'FLOW_PAC_PTM_AddProj',
    flowName: '新增项目任务审批',
    flowBelong: 'engineering',
    flowType: 'contract',
    description: '新增项目任务审批流程',
    approvalMethod: 'custom',
    pagePath: '/project/add?instance_code={instance_code}&business_id={business_id}',
    status: 'enabled',
    creator: 'fengyongjun',
    createTime: '2025-12-31',
    nodes: [
      { id: 'node1', type: 'initiator', name: '所有人' },
      { id: 'node2', type: 'approval', name: '项目经理', config: { type: 'superior' } },
      { id: 'node3', type: 'end', name: '流程结束' },
    ],
    lines: [{ from: 'node1', to: 'node2' }, { from: 'node2', to: 'node3' }],
  },
  {
    id: '3',
    flowCode: 'FLOW_ARC_CRD_ModifyC',
    flowName: '收款单编辑',
    flowBelong: 'receivable',
    flowType: 'payment',
    description: '收款单编辑审批',
    approvalMethod: 'simple',
    status: 'enabled',
    creator: 'jinhuimin',
    createTime: '2026-06-25',
    nodes: [
      { id: 'node1', type: 'initiator', name: '所有人' },
      { id: 'node2', type: 'approval', name: '财务主管', config: { type: 'specified', approvers: ['user2'] } },
      { id: 'node3', type: 'end', name: '流程结束' },
    ],
    lines: [{ from: 'node1', to: 'node2' }, { from: 'node2', to: 'node3' }],
  },
  {
    id: '4',
    flowCode: 'FLOW_PAC_PMC_OutTrans',
    flowName: '项目支出转移',
    flowBelong: 'engineering',
    flowType: 'contract',
    description: '项目支出转移审批',
    approvalMethod: 'custom',
    pagePath: '/project/transfer?instance_code={instance_code}&business_id={business_id}',
    status: 'enabled',
    creator: 'fengyongjun',
    createTime: '2025-12-31',
    nodes: [
      { id: 'node1', type: 'initiator', name: '所有人' },
      { id: 'node2', type: 'approval', name: '部门经理', config: { type: 'superior' } },
      { id: 'node3', type: 'approval', name: '财务总监', config: { type: 'specified', approvers: ['user3'] } },
      { id: 'node4', type: 'end', name: '流程结束' },
    ],
    lines: [{ from: 'node1', to: 'node2' }, { from: 'node2', to: 'node3' }, { from: 'node3', to: 'node4' }],
  },
  {
    id: '5',
    flowCode: 'FLOW_PAC_PMD_AdjustP',
    flowName: '调整项目信息审批',
    flowBelong: 'gateway',
    flowType: 'contract',
    description: '调整项目信息审批流程',
    approvalMethod: 'custom',
    pagePath: '/project/adjust?instance_code={instance_code}&business_id={business_id}',
    status: 'draft',
    creator: 'fengyongjun',
    createTime: '2025-12-31',
    nodes: [
      { id: 'node1', type: 'initiator', name: '所有人' },
      { id: 'node2', type: 'approval', name: '请设置审批人' },
      { id: 'node3', type: 'end', name: '流程结束' },
    ],
    lines: [{ from: 'node1', to: 'node2' }, { from: 'node2', to: 'node3' }],
  },
];

interface FlowStore {
  flows: Flow[];
  currentStep: 'basic' | 'design';
  currentFlow: Flow | null;
  designNodes: ProcessNode[];
  designLines: ProcessLine[];
  setCurrentStep: (step: 'basic' | 'design') => void;
  setCurrentFlow: (flow: Flow | null) => void;
  createNewFlow: (formData: FlowFormData) => void;
  updateFlowBasic: (formData: FlowFormData) => void;
  addApprovalNode: (afterNodeId: string) => void;
  updateNodeConfig: (nodeId: string, config: ProcessNode['config']) => void;
  updateNodeName: (nodeId: string, name: string) => void;
  saveDraft: () => void;
  publishFlow: () => void;
  toggleFlowStatus: (flowId: string) => void;
  deleteFlow: (flowId: string) => void;
  getFlowById: (flowId: string) => Flow | undefined;
  searchFlows: (filters: {
    name?: string;
    belong?: string;
    type?: string;
    status?: string;
  }) => Flow[];
  resetDesign: () => void;
}

export const useFlowStore = create<FlowStore>((set, get) => ({
  flows: mockFlows,
  currentStep: 'basic',
  currentFlow: null,
  designNodes: [
    { id: 'init_node', type: 'initiator', name: '所有人' },
    { id: 'first_approval', type: 'approval', name: '请设置审批人' },
    { id: 'end_node', type: 'end', name: '流程结束' },
  ],
  designLines: [
    { from: 'init_node', to: 'first_approval' },
    { from: 'first_approval', to: 'end_node' },
  ],

  setCurrentStep: (step) => set({ currentStep: step }),

  setCurrentFlow: (flow) => {
    if (flow) {
      set({
        currentFlow: flow,
        designNodes: [...flow.nodes],
        designLines: [...flow.lines],
      });
    } else {
      set({
        currentFlow: null,
        designNodes: [
          { id: 'init_node', type: 'initiator', name: '所有人' },
          { id: 'first_approval', type: 'approval', name: '请设置审批人' },
          { id: 'end_node', type: 'end', name: '流程结束' },
        ],
        designLines: [
          { from: 'init_node', to: 'first_approval' },
          { from: 'first_approval', to: 'end_node' },
        ],
      });
    }
  },

  createNewFlow: (formData) => {
    const newFlow: Flow = {
      id: `flow_${Date.now()}`,
      flowCode: formData.flowCode || generateFlowCode(),
      flowName: formData.flowName,
      flowBelong: formData.flowBelong,
      flowType: formData.flowType,
      description: formData.description,
      approvalMethod: formData.approvalMethod,
      pagePath: formData.pagePath,
      status: 'draft',
      creator: 'current_user',
      createTime: new Date().toISOString().split('T')[0],
      nodes: get().designNodes,
      lines: get().designLines,
    };
    set((state) => ({ flows: [...state.flows, newFlow], currentFlow: newFlow }));
  },

  updateFlowBasic: (formData) => {
    set((state) => {
      if (!state.currentFlow) return state;
      return {
        currentFlow: {
          ...state.currentFlow,
          flowCode: formData.flowCode || state.currentFlow.flowCode || generateFlowCode(),
          flowName: formData.flowName,
          flowBelong: formData.flowBelong,
          flowType: formData.flowType,
          description: formData.description,
          approvalMethod: formData.approvalMethod,
          pagePath: formData.pagePath,
        },
      };
    });
  },

  addApprovalNode: (afterNodeId) => {
    set((state) => {
      const newNodeId = generateNodeId();
      const newNode: ProcessNode = {
        id: newNodeId,
        type: 'approval',
        name: '请设置审批人',
      };

      const lines = state.designLines;
      const endLineIndex = lines.findIndex((line) => line.from === afterNodeId);
      
      let newLines: ProcessLine[];
      if (endLineIndex !== -1) {
        const endNodeId = lines[endLineIndex].to;
        newLines = [
          ...lines.slice(0, endLineIndex),
          { from: afterNodeId, to: newNodeId },
          { from: newNodeId, to: endNodeId },
          ...lines.slice(endLineIndex + 1),
        ];
      } else {
        newLines = [
          ...lines,
          { from: afterNodeId, to: newNodeId },
          { from: newNodeId, to: 'end_node' },
        ];
      }

      const insertIndex = state.designNodes.findIndex((node) => node.id === afterNodeId) + 1;
      const newNodes = [
        ...state.designNodes.slice(0, insertIndex),
        newNode,
        ...state.designNodes.slice(insertIndex),
      ];

      return { designNodes: newNodes, designLines: newLines };
    });
  },

  updateNodeConfig: (nodeId, config) => {
    set((state) => ({
      designNodes: state.designNodes.map((node) =>
        node.id === nodeId
          ? {
              ...node,
              config,
              name: config?.type === 'superior' ? '上级审批' : 
                    config?.type === 'selfSelect' ? '提交人自选' :
                    config?.approvers?.length ? config.approvers.join('、') : '请设置审批人',
            }
          : node
      ),
    }));
  },

  updateNodeName: (nodeId, name) => {
    set((state) => ({
      designNodes: state.designNodes.map((node) =>
        node.id === nodeId ? { ...node, name } : node
      ),
    }));
  },

  saveDraft: () => {
    set((state) => {
      if (!state.currentFlow) return state;
      const updatedFlow: Flow = {
        ...state.currentFlow,
        nodes: state.designNodes,
        lines: state.designLines,
        status: 'draft',
        createTime: new Date().toISOString().split('T')[0],
      };
      return {
        flows: state.flows.map((f) => (f.id === updatedFlow.id ? updatedFlow : f)),
        currentFlow: updatedFlow,
      };
    });
  },

  publishFlow: () => {
    set((state) => {
      if (!state.currentFlow) return state;
      const updatedFlow: Flow = {
        ...state.currentFlow,
        nodes: state.designNodes,
        lines: state.designLines,
        status: 'enabled',
        flowCode: state.currentFlow.flowCode || generateFlowCode(),
        createTime: new Date().toISOString().split('T')[0],
      };
      return {
        flows: state.flows.map((f) => (f.id === updatedFlow.id ? updatedFlow : f)),
        currentFlow: updatedFlow,
      };
    });
  },

  toggleFlowStatus: (flowId) => {
    set((state) => ({
      flows: state.flows.map((flow) =>
        flow.id === flowId
          ? {
              ...flow,
              status: flow.status === 'enabled' ? 'disabled' : 'enabled',
            }
          : flow
      ),
    }));
  },

  deleteFlow: (flowId) => {
    set((state) => ({
      flows: state.flows.filter((flow) => flow.id !== flowId),
    }));
  },

  getFlowById: (flowId) => {
    return get().flows.find((flow) => flow.id === flowId);
  },

  searchFlows: (filters) => {
    const { flows } = get();
    return flows.filter((flow) => {
      if (filters.name && !flow.flowName.includes(filters.name)) return false;
      if (filters.belong && flow.flowBelong !== filters.belong) return false;
      if (filters.type && flow.flowType !== filters.type) return false;
      if (filters.status && filters.status !== 'all' && flow.status !== filters.status) return false;
      return true;
    });
  },

  resetDesign: () => {
    set({
      designNodes: [
        { id: 'init_node', type: 'initiator', name: '所有人' },
        { id: 'first_approval', type: 'approval', name: '请设置审批人' },
        { id: 'end_node', type: 'end', name: '流程结束' },
      ],
      designLines: [
        { from: 'init_node', to: 'first_approval' },
        { from: 'first_approval', to: 'end_node' },
      ],
    });
  },
}));
