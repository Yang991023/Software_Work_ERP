import React, { useState, useEffect } from 'react';

export interface AccessRole {
  roleCode: string;
  roleName: string;
}

export interface IncompatibleRule {
  id: string;
  role1Code: string;
  role1Name: string;
  role2Code: string;
  role2Name: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired';
}

const mockRoles: AccessRole[] = [
  { roleCode: 'GD_QZ_202211', roleName: '广州分管专员' },
  { roleCode: 'TaskCenter-SIE', roleName: '系统执行官' },
  { roleCode: 'AILAP_203489', roleName: '合规管理员' },
  { roleCode: 'GD_BBL_202110', roleName: '广东本部管理员' },
  { roleCode: 'GD_3021', roleName: '广东全流程管理岗' },
  { roleCode: 'JS_3023', roleName: '江苏全流程管理岗' },
  { roleCode: 'ZJ_3022', roleName: '浙江全流程管理岗' },
  { roleCode: 'BJ_3027', roleName: '北京全流程管理岗' },
  { roleCode: 'SC_3028', roleName: '四川全流程管理岗' },
  { roleCode: 'SX_3041', roleName: '山西全流程管理岗' },
  { roleCode: 'HL_3025', roleName: '河南全流程管理岗' },
  { roleCode: 'SH_3029', roleName: '上海全流程管理岗' },
  { roleCode: 'GD_FP_202301', roleName: '广东财务审批岗' },
  { roleCode: 'GD_CG_202302', roleName: '广东采购管理岗' },
  { roleCode: 'GD_XS_202303', roleName: '广东销售管理岗' },
];

const mockRules: IncompatibleRule[] = [
  {
    id: '1',
    role1Code: 'GD_QZ_202211',
    role1Name: '广州分管专员',
    role2Code: 'AILAP_203489',
    role2Name: '合规管理员',
    startDate: '2024-01-01',
    endDate: '2025-12-31',
    status: 'expired'
  },
  {
    id: '2',
    role1Code: 'GD_BBL_202110',
    role1Name: '广东本部管理员',
    role2Code: 'GD_FP_202301',
    role2Name: '广东财务审批岗',
    startDate: '2025-01-01',
    endDate: '2026-12-31',
    status: 'active'
  },
  {
    id: '3',
    role1Code: 'GD_CG_202302',
    role1Name: '广东采购管理岗',
    role2Code: 'GD_XS_202303',
    role2Name: '广东销售管理岗',
    startDate: '2025-06-01',
    endDate: '2026-06-30',
    status: 'active'
  },
  {
    id: '4',
    role1Code: 'GD_3021',
    role1Name: '广东全流程管理岗',
    role2Code: 'TaskCenter-SIE',
    role2Name: '系统执行官',
    startDate: '2025-03-01',
    endDate: '2026-03-31',
    status: 'expired'
  },
  {
    id: '5',
    role1Code: 'JS_3023',
    role1Name: '江苏全流程管理岗',
    role2Code: 'ZJ_3022',
    role2Name: '浙江全流程管理岗',
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    status: 'active'
  },
];

const statusOptions = [
  { label: '全部', value: 'all' },
  { label: '生效中', value: 'active' },
  { label: '已过期', value: 'expired' }
];

export const IncompatibleRoleSettings: React.FC = () => {
  const [rules, setRules] = useState<IncompatibleRule[]>(mockRules);
  const [filteredRules, setFilteredRules] = useState<IncompatibleRule[]>(mockRules);
  const [searchRoleName, setSearchRoleName] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  
  const [showModal, setShowModal] = useState<boolean>(false);
  const [modalType, setModalType] = useState<'add' | 'edit'>('add');
  const [editingRule, setEditingRule] = useState<IncompatibleRule | null>(null);
  
  const [formData, setFormData] = useState({
    role1Code: '',
    role2Code: '',
    startDate: '',
    endDate: ''
  });
  
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [deleteRuleId, setDeleteRuleId] = useState<string | null>(null);

  useEffect(() => {
    filterRules();
  }, [searchRoleName, filterStatus]);

  const filterRules = () => {
    let result = [...rules];
    
    if (searchRoleName) {
      result = result.filter(rule => 
        rule.role1Name.includes(searchRoleName) || 
        rule.role2Name.includes(searchRoleName)
      );
    }
    
    if (filterStatus !== 'all') {
      result = result.filter(rule => rule.status === filterStatus);
    }
    
    setFilteredRules(result);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchRoleName('');
    setFilterStatus('all');
  };

  const getStatusLabel = (status: string) => {
    const option = statusOptions.find(opt => opt.value === status);
    return option ? option.label : status;
  };

  const isValidRule = (data: typeof formData): boolean => {
    if (!data.role1Code || !data.role2Code || !data.startDate || !data.endDate) {
      setErrorMessage('请完善所有必填配置项');
      return false;
    }
    
    if (data.role1Code === data.role2Code) {
      setErrorMessage('不可配置相同角色为互斥规则');
      return false;
    }
    
    if (data.endDate <= data.startDate) {
      setErrorMessage('规则结束日期需大于开始日期');
      return false;
    }
    
    const hasDuplicate = rules.some(rule => {
      const isSamePair = 
        (rule.role1Code === data.role1Code && rule.role2Code === data.role2Code) ||
        (rule.role1Code === data.role2Code && rule.role2Code === data.role1Code);
      return isSamePair && rule.status === 'active' && rule.id !== editingRule?.id;
    });
    
    if (hasDuplicate) {
      setErrorMessage('该角色互斥规则已存在，无需重复配置');
      return false;
    }
    
    setErrorMessage('');
    return true;
  };

  const openAddModal = () => {
    setModalType('add');
    setEditingRule(null);
    setFormData({
      role1Code: '',
      role2Code: '',
      startDate: '',
      endDate: ''
    });
    setErrorMessage('');
    setShowModal(true);
  };

  const openEditModal = (rule: IncompatibleRule) => {
    setModalType('edit');
    setEditingRule(rule);
    setFormData({
      role1Code: rule.role1Code,
      role2Code: rule.role2Code,
      startDate: rule.startDate,
      endDate: rule.endDate
    });
    setErrorMessage('');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingRule(null);
    setErrorMessage('');
  };

  const handleSave = () => {
    if (!isValidRule(formData)) return;
    
    const role1 = mockRoles.find(r => r.roleCode === formData.role1Code);
    const role2 = mockRoles.find(r => r.roleCode === formData.role2Code);
    
    const today = new Date().toISOString().split('T')[0];
    const isActive = formData.startDate <= today && formData.endDate >= today;
    
    if (modalType === 'add') {
      const newRule: IncompatibleRule = {
        id: Date.now().toString(),
        role1Code: formData.role1Code,
        role1Name: role1?.roleName || '',
        role2Code: formData.role2Code,
        role2Name: role2?.roleName || '',
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: isActive ? 'active' : 'expired'
      };
      setRules(prev => [...prev, newRule]);
    } else {
      setRules(prev => prev.map(rule => 
        rule.id === editingRule?.id 
          ? {
              ...rule,
              role1Code: formData.role1Code,
              role1Name: role1?.roleName || '',
              role2Code: formData.role2Code,
              role2Name: role2?.roleName || '',
              startDate: formData.startDate,
              endDate: formData.endDate,
              status: isActive ? 'active' : 'expired'
            }
          : rule
      ));
    }
    
    closeModal();
  };

  const handleDelete = (ruleId: string) => {
    setDeleteRuleId(ruleId);
    setShowConfirmModal(true);
  };

  const confirmDelete = () => {
    if (deleteRuleId) {
      setRules(prev => prev.filter(rule => rule.id !== deleteRuleId));
    }
    setShowConfirmModal(false);
    setDeleteRuleId(null);
  };

  const cancelDelete = () => {
    setShowConfirmModal(false);
    setDeleteRuleId(null);
  };

  const indexOfLastRule = currentPage * pageSize;
  const indexOfFirstRule = indexOfLastRule - pageSize;
  const currentRules = filteredRules.slice(indexOfFirstRule, indexOfLastRule);
  const totalPages = Math.ceil(filteredRules.length / pageSize);

  return (
    <div className="incompatible-role-settings flex-1 p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3">
          <h1 className="text-lg font-semibold text-white">访问角色不相容设置</h1>
          <p className="text-blue-100 text-xs mt-0.5">管理岗位互斥规则，保障权限分配合规性</p>
        </div>

        <div className="p-4 bg-gray-50/50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-medium text-gray-600 whitespace-nowrap">互斥角色名称</label>
                <input
                  type="text"
                  value={searchRoleName}
                  onChange={(e) => setSearchRoleName(e.target.value)}
                  className="w-48 px-2.5 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="请输入角色名称"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-medium text-gray-600 whitespace-nowrap">规则状态</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-24 px-2.5 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
                >
                  {statusOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={filterRules}
                  className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all"
                >
                  查询
                </button>
                <button
                  onClick={resetFilters}
                  className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 transition-all"
                >
                  重置
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500">
                共 <span className="font-semibold text-gray-700">{filteredRules.length}</span> 条记录
              </span>
              <button
                onClick={openAddModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                新增规则
              </button>
            </div>
          </div>
        </div>

        <div className="p-4">

        <div className="overflow-x-auto rounded-lg border border-gray-100">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50/80">
              <tr>
                <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  互不相容职责名称1
                </th>
                <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  互不相容职责名称2
                </th>
                <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  有效期
                </th>
                <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  规则状态
                </th>
                <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-50">
              {currentRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-blue-50/30 transition-colors duration-150">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{rule.role1Name}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{rule.role2Name}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-gray-500">{rule.startDate}</span>
                      <span className="text-gray-300">—</span>
                      <span className="text-xs text-gray-500">{rule.endDate}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                      rule.status === 'active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {getStatusLabel(rule.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(rule)}
                        className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        编辑
                      </button>
                      <button
                        onClick={() => handleDelete(rule.id)}
                        className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        删除
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {currentRules.length === 0 && (
            <div className="py-12 text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 mb-3">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-xs text-gray-500">暂无数据</p>
              <button
                onClick={openAddModal}
                className="mt-2 px-3 py-1.5 text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                + 新增不相容规则
              </button>
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="text-xs text-gray-500">
              显示 {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, filteredRules.length)} 条，共 {filteredRules.length} 条
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-gray-200 rounded-md text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                上一页
              </button>
              <div className="flex items-center gap-1 px-2.5 py-1 border border-gray-200 rounded-md">
                <span className="text-xs font-semibold text-blue-600">{currentPage}</span>
                <span className="text-gray-300">/</span>
                <span className="text-xs text-gray-500">{totalPages}</span>
              </div>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-gray-200 rounded-md text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                下一页
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
                className="px-2 py-1 border border-gray-200 rounded-md text-xs text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={10}>10条/页</option>
                <option value={20}>20条/页</option>
                <option value={50}>50条/页</option>
              </select>
            </div>
          </div>
        )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-semibold text-white">
                  {modalType === 'add' ? '新增不相容规则' : '编辑不相容规则'}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-blue-100 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-5">
              {errorMessage && (
                <div className="mb-3 px-3 py-2 bg-red-50 border border-red-200 rounded-md text-xs text-red-700 flex items-start gap-2">
                  <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {errorMessage}
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    互不相容职责名称1 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.role1Code}
                    onChange={(e) => setFormData(prev => ({ ...prev, role1Code: e.target.value }))}
                    className="w-full px-2.5 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="">请选择访问角色</option>
                    {mockRoles.map(role => (
                      <option key={role.roleCode} value={role.roleCode}>{role.roleName}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    互不相容职责名称2 <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.role2Code}
                    onChange={(e) => setFormData(prev => ({ ...prev, role2Code: e.target.value }))}
                    className="w-full px-2.5 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="">请选择访问角色</option>
                    {mockRoles.map(role => (
                      <option key={role.roleCode} value={role.roleCode}>{role.roleName}</option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      开始日期 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                      className="w-full px-2.5 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      结束日期 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                      className="w-full px-2.5 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={closeModal}
                  className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 transition-all text-xs font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleSave}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all text-xs font-medium"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showConfirmModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full mx-4 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-5">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-yellow-100 flex items-center justify-center">
                  <svg className="w-4 h-4 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-base font-semibold text-gray-900">确认删除</h3>
                  <p className="mt-1 text-xs text-gray-500">
                    删除后该规则将立即失效，不再参与权限校验，确定要删除吗？
                  </p>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={cancelDelete}
                  className="px-3 py-1.5 border border-gray-200 text-gray-600 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 transition-all text-xs font-medium"
                >
                  取消
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-3 py-1.5 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 transition-all text-xs font-medium"
                >
                  删除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};