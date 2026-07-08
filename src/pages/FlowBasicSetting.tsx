import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Send } from 'lucide-react';
import { useFlowStore } from '../store/flowStore';
import { FLOW_BELONG_OPTIONS, FLOW_TYPE_OPTIONS, FlowFormData } from '../types/flow';
import { Flow } from '../types/flow';

interface FlowBasicSettingProps {
  onBack: () => void;
  onNext: () => void;
  editFlow?: Flow | null;
}

export const FlowBasicSetting: React.FC<FlowBasicSettingProps> = ({ onBack, onNext, editFlow }) => {
  const { createNewFlow, updateFlowBasic, saveDraft, publishFlow, setCurrentStep } = useFlowStore();
  const [formData, setFormData] = useState<FlowFormData>({
    flowCode: '',
    flowName: '',
    flowBelong: 'asset',
    flowType: 'contract',
    description: '',
    approvalMethod: 'custom',
    pagePath: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editFlow) {
      setFormData({
        flowCode: editFlow.flowCode,
        flowName: editFlow.flowName,
        flowBelong: editFlow.flowBelong,
        flowType: editFlow.flowType,
        description: editFlow.description || '',
        approvalMethod: editFlow.approvalMethod,
        pagePath: editFlow.pagePath || '',
      });
    }
  }, [editFlow]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.flowName.trim()) {
      newErrors.flowName = '请输入流程名称';
    }
    
    if (!formData.flowBelong) {
      newErrors.flowBelong = '请选择流程归属';
    }
    
    if (!formData.flowType) {
      newErrors.flowType = '请选择流程类型';
    }
    
    if (formData.approvalMethod === 'custom' && !formData.pagePath?.trim()) {
      newErrors.pagePath = '请输入页面路径';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!formData.flowName.trim()) {
      setErrors({ flowName: '请输入流程名称' });
      return;
    }
    
    if (editFlow) {
      updateFlowBasic(formData);
      saveDraft();
    } else {
      createNewFlow(formData);
    }
    
    alert('已保存为草稿');
  };

  const handleNext = () => {
    if (!validate()) return;
    
    if (editFlow) {
      updateFlowBasic(formData);
    } else {
      createNewFlow(formData);
    }
    
    setCurrentStep('design');
    onNext();
  };

  const handlePublish = () => {
    if (!validate()) return;
    
    if (editFlow) {
      updateFlowBasic(formData);
    } else {
      createNewFlow(formData);
    }
    
    setCurrentStep('design');
    onNext();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="flex-1 bg-gray-50 overflow-auto">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="text-sm">返回</span>
            </button>
            
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-medium">1</div>
                <span className="text-sm font-medium text-gray-700">基础设置</span>
              </div>
              <div className="w-12 h-0.5 bg-gray-300"></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-400 flex items-center justify-center text-sm font-medium">2</div>
                <span className="text-sm text-gray-400">流程设计</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              <Save size={16} />
              保存
            </button>
            <button
              onClick={handlePublish}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              <Send size={16} />
              发布
            </button>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-8 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {editFlow ? '编辑流程' : '新建流程'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-8">
              <div className="space-y-6">
                <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                流程定义编码
              </label>
              <input
                type="text"
                value={formData.flowCode}
                onChange={(e) => setFormData({ ...formData, flowCode: e.target.value })}
                placeholder="请输入流程定义编码（未填写则系统自动生成FLOW_开头编码）"
                className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="text-red-500 mr-1">*</span>流程名称
              </label>
              <input
                type="text"
                value={formData.flowName}
                onChange={(e) => setFormData({ ...formData, flowName: e.target.value })}
                placeholder="请输入流程名称"
                className={`w-full px-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${
                  errors.flowName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.flowName && (
                <p className="mt-1 text-sm text-red-500">{errors.flowName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="text-red-500 mr-1">*</span>流程归属
              </label>
              <select
                value={formData.flowBelong}
                onChange={(e) => setFormData({ ...formData, flowBelong: e.target.value as FlowFormData['flowBelong'] })}
                className={`w-full px-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white ${
                  errors.flowBelong ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                {FLOW_BELONG_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.flowBelong && (
                <p className="mt-1 text-sm text-red-500">{errors.flowBelong}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="text-red-500 mr-1">*</span>流程类型
              </label>
              <select
                value={formData.flowType}
                onChange={(e) => setFormData({ ...formData, flowType: e.target.value as FlowFormData['flowType'] })}
                className={`w-full px-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white ${
                  errors.flowType ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                {FLOW_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {errors.flowType && (
                <p className="mt-1 text-sm text-red-500">{errors.flowType}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                流程描述
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="填写业务备注说明"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                <span className="text-red-500 mr-1">*</span>审批方式
              </label>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="approvalMethod"
                    value="custom"
                    checked={formData.approvalMethod === 'custom'}
                    onChange={(e) => setFormData({ ...formData, approvalMethod: e.target.value as 'custom' })}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">自定义页面关联（跳转审批）</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="approvalMethod"
                    value="simple"
                    checked={formData.approvalMethod === 'simple'}
                    onChange={(e) => setFormData({ ...formData, approvalMethod: e.target.value as 'simple' })}
                    className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">简易表单配置（弹出审批）</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="text-red-500 mr-1">*</span>页面路径
              </label>
              <input
                type="text"
                value={formData.pagePath}
                onChange={(e) => setFormData({ ...formData, pagePath: e.target.value })}
                placeholder="请输入页面路径"
                disabled={formData.approvalMethod !== 'custom'}
                className={`w-full px-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${
                  formData.approvalMethod !== 'custom'
                    ? 'bg-gray-100 cursor-not-allowed border-gray-200'
                    : errors.pagePath
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
              />
              <p className="mt-1 text-xs text-gray-500">
                页面路径?instance_code=流程实例编码（唯一）&business_id=业务单据ID
              </p>
              {errors.pagePath && (
                <p className="mt-1 text-sm text-red-500">{errors.pagePath}</p>
              )}
            </div>

            <div className="pt-6 border-t border-gray-200 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  下一步
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
