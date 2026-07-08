import React, { useState, useEffect } from 'react';

export interface User {
  id: string;
  employeeId: string;
  username: string;
  name: string;
  userType: 'internal' | 'external';
  company: string;
  organization: string;
  status: 'active' | 'inactive';
  dataRole?: string;
  accessRoles: string[];
}

export interface Role {
  code: string;
  name: string;
  type: 'data' | 'access';
}

const mockUsers: User[] = [
  {
    id: '1',
    employeeId: '1002',
    username: 'admin',
    name: '管理员',
    userType: 'external',
    company: '中国移动单位',
    organization: '中国移动组织',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['基础数据管理员', '基础底座管理员']
  },
  {
    id: '2',
    employeeId: '1003',
    username: 'admin',
    name: '管理员',
    userType: 'external',
    company: '中国移动单位',
    organization: '中国移动组织',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['基础数据管理员']
  },
  {
    id: '3',
    employeeId: '1013',
    username: 'lich',
    name: '刘朝贤',
    userType: 'external',
    company: '中国移动',
    organization: '中国移动组织',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['系统执行官']
  },
  {
    id: '4',
    employeeId: '1013',
    username: 'loucz3',
    name: '娄智多',
    userType: 'external',
    company: '中国移动单位',
    organization: '中国移动',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['合规管理员']
  },
  {
    id: '5',
    employeeId: '1014',
    username: 'lich',
    name: '刘单荔',
    userType: 'internal',
    company: '中国移动单位',
    organization: '中国移动',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['广东本部管理员']
  },
  {
    id: '6',
    employeeId: '1007',
    username: 'zhangbiao',
    name: '张彪',
    userType: 'internal',
    company: '中国移动单位',
    organization: '中国移动',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['广东全流程管理岗']
  },
  {
    id: '7',
    employeeId: '1005',
    username: 'huangxin',
    name: '黄信',
    userType: 'internal',
    company: '中国移动单位',
    organization: '中国移动',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['江苏全流程管理岗']
  },
  {
    id: '8',
    employeeId: '1011',
    username: 'pengxy',
    name: '庞绪洋',
    userType: 'internal',
    company: '中国移动',
    organization: '财务部',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['广东财务审批岗']
  },
  {
    id: '9',
    employeeId: '6666',
    username: 'liuxf',
    name: '刘笑芳',
    userType: 'internal',
    company: '中国移动',
    organization: '技术部',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['广东采购管理岗']
  },
  {
    id: '10',
    employeeId: '50566',
    username: 'gaoxiang',
    name: '高翔',
    userType: 'internal',
    company: '中国移动',
    organization: '技术部',
    status: 'active',
    dataRole: '广东通用管理员',
    accessRoles: ['广东销售管理岗']
  },
];

const mockDataRoles: Role[] = [
  { code: 'GD_TY', name: '广东通用管理员', type: 'data' },
  { code: 'GD_BG', name: '广东本部管理员', type: 'data' },
  { code: 'JS_TY', name: '江苏通用管理员', type: 'data' },
  { code: 'ZJ_TY', name: '浙江通用管理员', type: 'data' },
];

const mockAccessRoles: Role[] = [
  { code: 'GD_QZ_202211', name: '广州分管专员', type: 'access' },
  { code: 'TaskCenter-SIE', name: '系统执行官', type: 'access' },
  { code: 'AILAP_203489', name: '合规管理员', type: 'access' },
  { code: 'GD_BBL_202110', name: '广东本部管理员', type: 'access' },
  { code: 'GD_3021', name: '广东全流程管理岗', type: 'access' },
  { code: 'JS_3023', name: '江苏全流程管理岗', type: 'access' },
  { code: 'ZJ_3022', name: '浙江全流程管理岗', type: 'access' },
  { code: 'GD_FP_202301', name: '广东财务审批岗', type: 'access' },
  { code: 'GD_CG_202302', name: '广东采购管理岗', type: 'access' },
  { code: 'GD_XS_202303', name: '广东销售管理岗', type: 'access' },
  { code: 'DataAdmin', name: '基础数据管理员', type: 'access' },
  { code: 'BaseAdmin', name: '基础底座管理员', type: 'access' },
];

interface IncompatibleRule {
  role1Name: string;
  role2Name: string;
  status: 'active' | 'expired';
}

const incompatibleRules: IncompatibleRule[] = [
  { role1Name: '广州分管专员', role2Name: '合规管理员', status: 'expired' },
  { role1Name: '广东本部管理员', role2Name: '广东财务审批岗', status: 'active' },
  { role1Name: '广东采购管理岗', role2Name: '广东销售管理岗', status: 'active' },
  { role1Name: '广东全流程管理岗', role2Name: '系统执行官', status: 'expired' },
  { role1Name: '江苏全流程管理岗', role2Name: '浙江全流程管理岗', status: 'active' },
];

const userTypeOptions = [
  { label: '全部', value: 'all' },
  { label: '内部用户', value: 'internal' },
  { label: '外部用户', value: 'external' }
];

const statusOptions = [
  { label: '全部', value: 'all' },
  { label: '已启用', value: 'active' },
  { label: '未启用', value: 'inactive' }
];

export const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(mockUsers);
  const [searchEmployeeId, setSearchEmployeeId] = useState<string>('');
  const [searchUsername, setSearchUsername] = useState<string>('');
  const [searchName, setSearchName] = useState<string>('');
  const [filterRole, setFilterRole] = useState<string>('');
  const [filterUserType, setFilterUserType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);

  const [showRoleModal, setShowRoleModal] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [roleGroups, setRoleGroups] = useState<{ dataRole: string; accessRoles: string[] }[]>([]);
  const [incompatibleWarnings, setIncompatibleWarnings] = useState<string[]>([]);
  
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: 'success' | 'error' | 'warning' }>({
    visible: false,
    message: '',
    type: 'error'
  });

  useEffect(() => {
    filterUsers();
  }, [searchEmployeeId, searchUsername, searchName, filterRole, filterUserType, filterStatus]);

  const filterUsers = () => {
    let result = [...users];

    if (searchEmployeeId) {
      result = result.filter(user => user.employeeId.includes(searchEmployeeId));
    }

    if (searchUsername) {
      result = result.filter(user => user.username.includes(searchUsername));
    }

    if (searchName) {
      result = result.filter(user => user.name.includes(searchName));
    }

    if (filterRole) {
      result = result.filter(user => 
        user.dataRole === filterRole || 
        user.accessRoles.some(role => role === filterRole)
      );
    }

    if (filterUserType !== 'all') {
      result = result.filter(user => user.userType === filterUserType);
    }

    if (filterStatus !== 'all') {
      result = result.filter(user => user.status === filterStatus);
    }

    setFilteredUsers(result);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchEmployeeId('');
    setSearchUsername('');
    setSearchName('');
    setFilterRole('');
    setFilterUserType('all');
    setFilterStatus('all');
  };

  const getUserTypeLabel = (type: string) => {
    const option = userTypeOptions.find(opt => opt.value === type);
    return option ? option.label : type;
  };

  const getStatusLabel = (status: string) => {
    const option = statusOptions.find(opt => opt.value === status);
    return option ? option.label : status;
  };

  const checkIncompatibleRoles = (accessRoles: string[]) => {
    const warnings: string[] = [];
    const activeRules = incompatibleRules.filter(r => r.status === 'active');
    
    for (let i = 0; i < accessRoles.length; i++) {
      for (let j = i + 1; j < accessRoles.length; j++) {
        const role1 = accessRoles[i];
        const role2 = accessRoles[j];
        
        const hasConflict = activeRules.some(rule => 
          (rule.role1Name === role1 && rule.role2Name === role2) ||
          (rule.role1Name === role2 && rule.role2Name === role1)
        );
        
        if (hasConflict) {
          warnings.push(`${role1} 与 ${role2} 存在互斥规则，不可同时分配`);
        }
      }
    }
    
    return warnings;
  };

  const openRoleModal = (user: User) => {
    setSelectedUser(user);
    setRoleGroups([{ dataRole: user.dataRole || '', accessRoles: [...user.accessRoles] }]);
    setIncompatibleWarnings(checkIncompatibleRoles(user.accessRoles));
    setShowRoleModal(true);
  };

  const closeRoleModal = () => {
    setShowRoleModal(false);
    setSelectedUser(null);
    setRoleGroups([]);
  };

  const addRoleGroup = () => {
    setRoleGroups(prev => [...prev, { dataRole: '', accessRoles: [] }]);
  };

  const removeRoleGroup = (index: number) => {
    setRoleGroups(prev => prev.filter((_, i) => i !== index));
  };

  const updateDataRole = (index: number, dataRole: string) => {
    setRoleGroups(prev => prev.map((group, i) => 
      i === index ? { ...group, dataRole } : group
    ));
  };

  const addAccessRole = (index: number, roleName: string) => {
    setRoleGroups(prev => {
      const updated = prev.map((group, i) => 
        i === index 
          ? { ...group, accessRoles: [...group.accessRoles, roleName] }
          : group
      );
      const allRoles = updated.flatMap(g => g.accessRoles);
      setIncompatibleWarnings(checkIncompatibleRoles(allRoles));
      return updated;
    });
  };

  const removeAccessRole = (groupIndex: number, roleName: string) => {
    setRoleGroups(prev => {
      const updated = prev.map((group, i) => 
        i === groupIndex 
          ? { ...group, accessRoles: group.accessRoles.filter(r => r !== roleName) }
          : group
      );
      const allRoles = updated.flatMap(g => g.accessRoles);
      setIncompatibleWarnings(checkIncompatibleRoles(allRoles));
      return updated;
    });
  };

  const showToast = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };

  const handleSaveRoles = () => {
    if (!selectedUser) return;

    const hasValidGroup = roleGroups.some(group => group.dataRole || group.accessRoles.length > 0);
    if (!hasValidGroup) {
      showToast('请至少配置一个有效的角色组', 'warning');
      return;
    }

    const allRoles = roleGroups.flatMap(group => group.accessRoles);
    const conflicts = checkIncompatibleRoles(allRoles);
    
    if (conflicts.length > 0) {
      showToast(`检测到${conflicts.length}项互斥规则冲突，无法保存：${conflicts[0]}${conflicts.length > 1 ? '...' : ''}`, 'error');
      return;
    }

    setUsers(prev => prev.map(user => 
      user.id === selectedUser.id
        ? {
            ...user,
            dataRole: roleGroups[0]?.dataRole || '',
            accessRoles: roleGroups.flatMap(group => group.accessRoles)
          }
        : user
    ));

    closeRoleModal();
    showToast('角色分配成功', 'success');
  };

  const indexOfLastUser = currentPage * pageSize;
  const indexOfFirstUser = indexOfLastUser - pageSize;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / pageSize);

  return (
    <div className="user-management flex-1 p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3">
          <h1 className="text-lg font-semibold text-white">用户管理</h1>
          <p className="text-blue-100 text-xs mt-0.5">管理系统用户，分配角色权限</p>
        </div>

        <div className="p-4 bg-gray-50/50">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-medium text-gray-600 whitespace-nowrap">工号</label>
              <input
                type="text"
                value={searchEmployeeId}
                onChange={(e) => setSearchEmployeeId(e.target.value)}
                className="w-32 px-2.5 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="工号"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-medium text-gray-600 whitespace-nowrap">用户账号</label>
              <input
                type="text"
                value={searchUsername}
                onChange={(e) => setSearchUsername(e.target.value)}
                className="w-32 px-2.5 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="用户账号"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-medium text-gray-600 whitespace-nowrap">姓名</label>
              <input
                type="text"
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                className="w-32 px-2.5 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="姓名"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-medium text-gray-600 whitespace-nowrap">角色</label>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="w-32 px-2.5 py-1.5 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
              >
                <option value="">请选择</option>
                {[...mockDataRoles, ...mockAccessRoles].map(role => (
                  <option key={role.code} value={role.name}>{role.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={filterUsers}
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
            <button className="ml-auto px-3 py-1.5 text-gray-600 text-xs font-medium hover:text-gray-700">
              更多
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              新增
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-medium rounded-md hover:bg-blue-100 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              角色复制
            </button>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-medium rounded-md hover:bg-blue-100 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              导入
            </button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-100">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50/80">
                <tr>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    工号
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    用户账号
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    姓名
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    用户类型
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    所属单位
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    所属组织
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    启用状态
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-50">
                {currentUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-blue-50/30 transition-colors duration-150">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{user.employeeId}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{user.username}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{user.name}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        user.userType === 'internal' 
                          ? 'bg-blue-100 text-blue-700' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {getUserTypeLabel(user.userType)}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-xs text-gray-500">{user.company}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-xs text-gray-500">{user.organization}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        user.status === 'active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        {getStatusLabel(user.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button className="text-xs font-medium text-blue-600 hover:text-blue-700">
                          详情
                        </button>
                        <span className="text-gray-300">|</span>
                        <button className="text-xs font-medium text-blue-600 hover:text-blue-700">
                          编辑
                        </button>
                        <span className="text-gray-300">|</span>
                        <button 
                          onClick={() => openRoleModal(user)}
                          className="text-xs font-medium text-blue-600 hover:text-blue-700"
                        >
                          分配角色
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-2">
              <div className="text-xs text-gray-500">
                总共 {filteredUsers.length} 条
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
                {Array.from({ length: totalPages }, (_, i) => i + 1).slice(
                  Math.max(0, currentPage - 3),
                  Math.min(totalPages, currentPage + 2)
                ).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                      page === currentPage
                        ? 'bg-blue-600 text-white'
                        : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center gap-1 px-2.5 py-1 border border-gray-200 rounded-md text-xs font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  下一页
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="px-2 py-1 border border-gray-200 rounded-md text-xs text-gray-600 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={20}>20条/页</option>
                  <option value={50}>50条/页</option>
                  <option value={100}>100条/页</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {showRoleModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-gray-50 px-5 py-3 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-semibold text-gray-900">分配角色</h3>
                <button
                  onClick={closeRoleModal}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-5">
              <div className="space-y-3">
                {roleGroups.map((group, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-medium text-gray-700">角色组 {index + 1}</span>
                      {roleGroups.length > 1 && (
                        <button
                          onClick={() => removeRoleGroup(index)}
                          className="text-xs text-red-600 hover:text-red-700"
                        >
                          删除
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          <span className="text-red-500">*</span> 数据角色
                        </label>
                        <select
                          value={group.dataRole}
                          onChange={(e) => updateDataRole(index, e.target.value)}
                          className="w-full px-2.5 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
                        >
                          <option value="">请选择数据角色</option>
                          {mockDataRoles.map(role => (
                            <option key={role.code} value={role.name}>{role.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">
                          <span className="text-red-500">*</span> 访问角色
                        </label>
                        <div className="relative">
                          <select
                            onChange={(e) => {
                              if (e.target.value) {
                                addAccessRole(index, e.target.value);
                                e.target.value = '';
                              }
                            }}
                            className="w-full px-2.5 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white"
                          >
                            <option value="">请选择访问角色</option>
                            {mockAccessRoles.map(role => (
                              <option key={role.code} value={role.name}>{role.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {group.accessRoles.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {group.accessRoles.map(role => (
                          <span
                            key={role}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-md"
                          >
                            {role}
                            <button
                              onClick={() => removeAccessRole(index, role)}
                              className="hover:text-blue-800"
                            >
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={addRoleGroup}
                className="mt-4 w-full py-2 border border-dashed border-gray-300 text-gray-500 text-xs font-medium rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors flex items-center justify-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                + 新增角色组
              </button>
            </div>

            <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-2">
              <button
                onClick={closeRoleModal}
                className="px-4 py-2 border border-gray-200 text-gray-600 text-sm font-medium rounded-md hover:bg-gray-100 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSaveRoles}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                保存
              </button>
            </div>
          </div>
        </div>
      )}

      {toast.visible && (
        <div className="fixed top-4 right-4 z-[100] animate-in slide-in-from-right duration-300">
          <div className="bg-white border border-gray-100 rounded-lg shadow-lg w-64">
            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100">
              <div className="flex items-center gap-2">
                {toast.type === 'success' && (
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
                {toast.type === 'error' && (
                  <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                )}
                {toast.type === 'warning' && (
                  <div className="w-5 h-5 rounded-full bg-yellow-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                )}
                <span className={`text-xs font-semibold ${
                  toast.type === 'success' ? 'text-green-600' : 
                  toast.type === 'error' ? 'text-red-600' : 'text-yellow-600'
                }`}>
                  {toast.type === 'success' ? '成功' : 
                   toast.type === 'error' ? '错误' : '警告'}
                </span>
                <span className="text-[10px] text-gray-400 uppercase font-medium">
                  {toast.type === 'success' ? 'SUCCESS' : 
                   toast.type === 'error' ? 'ERROR' : 'WARNING'}
                </span>
              </div>
              <button
                onClick={() => setToast(prev => ({ ...prev, visible: false }))}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-3 py-2">
              <p className="text-xs text-gray-600">{toast.message}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};