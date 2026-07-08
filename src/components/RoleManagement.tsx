import React, { useState, useEffect } from 'react';

interface Role {
  roleCode: string;
  roleName: string;
  roleCategory: string;
  roleDescription: string;
  enabled: boolean;
}

const mockRoles: Role[] = [
  {
    roleCode: "GD_QZ_202211",
    roleName: "广州分管专员",
    roleCategory: "",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "TaskCenter-SIE",
    roleName: "系统执行官",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "YESV",
    roleName: "test",
    roleCategory: "",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "AILAP_203489",
    roleName: "合规管理员",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "GD_BBL_202110",
    roleName: "广东本部管理员",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "GD_3021",
    roleName: "广东全流程管理岗",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "JS_3023",
    roleName: "江苏全流程管理岗",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "ZJ_3022",
    roleName: "浙江全流程管理岗",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "BJ_3027",
    roleName: "北京全流程管理岗",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "SC_3028",
    roleName: "四川全流程管理岗",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "SX_3041",
    roleName: "山西全流程管理岗",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  },
  {
    roleCode: "HL_3025",
    roleName: "河南全流程管理岗",
    roleCategory: "审批角色",
    roleDescription: "",
    enabled: true
  }
];

export const RoleManagement: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [filteredRoles, setFilteredRoles] = useState<Role[]>(mockRoles);
  const [roleCode, setRoleCode] = useState<string>('');
  const [roleName, setRoleName] = useState<string>('');
  const [roleCategory, setRoleCategory] = useState<string>('全部');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [modalType, setModalType] = useState<'add' | 'edit' | 'detail'>('add');
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  useEffect(() => {
    filterRoles();
  }, [roleCode, roleName, roleCategory]);

  const filterRoles = () => {
    let result = [...roles];
    
    if (roleCode) {
      result = result.filter(role => role.roleCode.includes(roleCode));
    }
    
    if (roleName) {
      result = result.filter(role => role.roleName.includes(roleName));
    }
    
    if (roleCategory !== '全部') {
      result = result.filter(role => role.roleCategory === roleCategory);
    }
    
    setFilteredRoles(result);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setRoleCode('');
    setRoleName('');
    setRoleCategory('全部');
  };

  const toggleRoleStatus = (roleCode: string) => {
    setRoles(prevRoles => 
      prevRoles.map(role => 
        role.roleCode === roleCode 
          ? { ...role, enabled: !role.enabled } 
          : role
      )
    );
  };

  const openModal = (type: 'add' | 'edit' | 'detail', role?: Role) => {
    setModalType(type);
    setSelectedRole(role || null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedRole(null);
  };

  const handleAddRole = (newRole: Role) => {
    setRoles(prevRoles => [...prevRoles, newRole]);
    closeModal();
  };

  const handleEditRole = (updatedRole: Role) => {
    setRoles(prevRoles => 
      prevRoles.map(role => 
        role.roleCode === updatedRole.roleCode 
          ? updatedRole 
          : role
      )
    );
    closeModal();
  };

  const indexOfLastRole = currentPage * pageSize;
  const indexOfFirstRole = indexOfLastRole - pageSize;
  const currentRoles = filteredRoles.slice(indexOfFirstRole, indexOfLastRole);
  const totalPages = Math.ceil(filteredRoles.length / pageSize);

  return (
    <div className="role-management flex-1 p-6 bg-gray-50">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex space-x-4">
            <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-md font-medium">
              角色管理
            </div>
            <div>
              <button className="text-gray-500 hover:text-blue-600">
                用户管理
              </button>
            </div>
            <div>
              <button className="text-gray-500 hover:text-blue-600">
                系统配置管理
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex space-x-4 items-center">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                角色编码
              </label>
              <input
                type="text"
                value={roleCode}
                onChange={(e) => setRoleCode(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入角色编码"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                角色名称
              </label>
              <input
                type="text"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="请输入角色名称"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                角色分类
              </label>
              <select
                value={roleCategory}
                onChange={(e) => setRoleCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="全部">全部</option>
                <option value="审批角色">审批角色</option>
              </select>
            </div>
            <div className="flex items-end space-x-2">
              <button
                onClick={filterRoles}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                搜索
              </button>
              <button
                onClick={resetFilters}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
              >
                重置
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <button
            onClick={() => openModal('add')}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            + 新增
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  角色编码
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  角色名称
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  角色分类
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  角色描述
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  启用状态
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentRoles.map((role) => (
                <tr key={role.roleCode} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {role.roleCode}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {role.roleName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {role.roleCategory || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {role.roleDescription || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={role.enabled}
                        onChange={() => toggleRoleStatus(role.roleCode)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => openModal('detail', role)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        详情
                      </button>
                      <button
                        onClick={() => openModal('edit', role)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        编辑
                      </button>
                      <button
                        onClick={() => openModal('detail', role)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        分配权限
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex justify-between items-center">
          <div className="text-sm text-gray-500">
            总共 {filteredRoles.length} 条
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              上一页
            </button>
            <span className="text-sm text-gray-700">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              下一页
            </button>
            <select
              value={pageSize}
              onChange={(e) => setPageSize(Number(e.target.value))}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700"
            >
              <option value={10}>10条</option>
              <option value={20}>20条</option>
              <option value={50}>50条</option>
              <option value={100}>100条</option>
            </select>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {modalType === 'add' ? '新增角色' : modalType === 'edit' ? '编辑角色' : '角色详情'}
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  角色编码
                </label>
                <input
                  type="text"
                  defaultValue={selectedRole?.roleCode || ''}
                  disabled={modalType === 'detail'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  角色名称
                </label>
                <input
                  type="text"
                  defaultValue={selectedRole?.roleName || ''}
                  disabled={modalType === 'detail'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  角色分类
                </label>
                <select
                  defaultValue={selectedRole?.roleCategory || ''}
                  disabled={modalType === 'detail'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">请选择</option>
                  <option value="审批角色">审批角色</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  角色描述
                </label>
                <textarea
                  defaultValue={selectedRole?.roleDescription || ''}
                  disabled={modalType === 'detail'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  启用状态
                </label>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedRole?.enabled || false}
                    disabled={modalType === 'detail'}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">
                    {selectedRole?.enabled ? '启用' : '禁用'}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex justify-end space-x-2">
              {modalType !== 'detail' && (
                <button
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  取消
                </button>
              )}
              {modalType === 'add' && (
                <button
                  onClick={() => handleAddRole({
                    roleCode: Math.random().toString(36).substring(2, 15),
                    roleName: '新角色',
                    roleCategory: '',
                    roleDescription: '',
                    enabled: true
                  })}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  保存
                </button>
              )}
              {modalType === 'edit' && (
                <button
                  onClick={() => handleEditRole({
                    ...selectedRole!,
                    roleName: selectedRole?.roleName || '编辑角色'
                  })}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  保存
                </button>
              )}
              {modalType === 'detail' && (
                <button
                  onClick={closeModal}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  确定
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};