import React, { useState } from 'react';
import { X, Users, ChevronRight, ChevronLeft } from 'lucide-react';
import { ProcessNode } from '../types/flow';
import { useFlowStore } from '../store/flowStore';

interface ApprovalNodeModalProps {
  node: ProcessNode;
  onClose: () => void;
}

const mockUsers = [
  { id: 'user1', empNo: '0307', account: 'czh', name: '陈志浩', role: '广东通用管理员' },
  { id: 'user2', empNo: '100000000002', account: 'zym', name: '朱耀明', role: '广东通用管理员' },
  { id: 'user3', empNo: '100000001', account: 'chenwei', name: '陈伟', role: '广东配置专用角色' },
  { id: 'user4', empNo: '1000001', account: 'huangjunhao', name: 'huangjunhao', role: '广东通用管理员' },
  { id: 'user5', empNo: '10001', account: 'liuzhibo', name: '刘志波', role: '广东通用管理员' },
  { id: 'user6', empNo: '10001', account: 'liuzhibo', name: '刘志波', role: '广东通用管理员' },
  { id: 'user7', empNo: '10002', account: 'wangwu', name: '王五', role: '资产部管理员' },
  { id: 'user8', empNo: '10003', account: 'zhaoliu', name: '赵六', role: '应收部管理员' },
];

export const ApprovalNodeModal: React.FC<ApprovalNodeModalProps> = ({ node, onClose }) => {
  const { updateNodeConfig } = useFlowStore();
  const [approvalType, setApprovalType] = useState<string>(
    node.config?.type || 'specified'
  );
  const [selectedUsers, setSelectedUsers] = useState<string[]>(
    node.config?.approvers || []
  );
  const [showUserPicker, setShowUserPicker] = useState(false);
  const [needAccountSet, setNeedAccountSet] = useState<boolean>(
    node.config?.needAccountSet || false
  );
  const [leftSearch, setLeftSearch] = useState('');
  const [rightSearch, setRightSearch] = useState('');
  const [leftPage, setLeftPage] = useState(1);
  const pageSize = 5;

  const handleConfirm = () => {
    if (approvalType === 'specified') {
      updateNodeConfig(node.id, {
        type: 'specified',
        approvers: selectedUsers,
        needAccountSet,
      });
    } else if (approvalType === 'superior') {
      updateNodeConfig(node.id, { type: 'superior', needAccountSet });
    } else if (approvalType === 'selfSelect') {
      updateNodeConfig(node.id, { type: 'selfSelect', needAccountSet });
    }
    onClose();
  };

  const unselectedUsers = mockUsers.filter((user) => !selectedUsers.includes(user.id));
  const filteredLeftUsers = unselectedUsers.filter(
    (user) =>
      user.name.includes(leftSearch) ||
      user.account.includes(leftSearch) ||
      user.empNo.includes(leftSearch)
  );
  const paginatedLeftUsers = filteredLeftUsers.slice(
    (leftPage - 1) * pageSize,
    leftPage * pageSize
  );
  const totalLeftPages = Math.ceil(filteredLeftUsers.length / pageSize);

  const selectedUserList = mockUsers.filter((user) => selectedUsers.includes(user.id));
  const filteredRightUsers = selectedUserList.filter(
    (user) =>
      user.name.includes(rightSearch) ||
      user.account.includes(rightSearch) ||
      user.empNo.includes(rightSearch)
  );

  const moveToRight = (userId: string) => {
    setSelectedUsers((prev) => [...prev, userId]);
  };

  const moveAllToRight = () => {
    const allUnselectedIds = unselectedUsers.map((u) => u.id);
    setSelectedUsers((prev) => [...new Set([...prev, ...allUnselectedIds])]);
  };

  const moveToLeft = (userId: string) => {
    setSelectedUsers((prev) => prev.filter((id) => id !== userId));
  };

  const moveAllToLeft = () => {
    setSelectedUsers([]);
  };

  const toggleLeftSelectAll = () => {
    if (paginatedLeftUsers.length > 0) {
      const currentPageIds = paginatedLeftUsers.map((u) => u.id);
      const allSelected = currentPageIds.every((id) => selectedUsers.includes(id));
      if (allSelected) {
        setSelectedUsers((prev) => prev.filter((id) => !currentPageIds.includes(id)));
      } else {
        setSelectedUsers((prev) => [...new Set([...prev, ...currentPageIds])]);
      }
    }
  };

  const isAllLeftSelected = paginatedLeftUsers.length > 0 &&
    paginatedLeftUsers.every((u) => selectedUsers.includes(u.id));

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-end z-50">
        <div className="bg-white w-[480px] h-full flex flex-col animate-slide-in">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">审批节点</h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          <div className="flex-1 p-6 overflow-auto">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">审批人</label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="approvalType"
                      value="specified"
                      checked={approvalType === 'specified'}
                      onChange={(e) => setApprovalType(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">指定成员</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="approvalType"
                      value="superior"
                      checked={approvalType === 'superior'}
                      onChange={(e) => setApprovalType(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">上级审批</span>
                  </label>

                  <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <input
                      type="radio"
                      name="approvalType"
                      value="selfSelect"
                      checked={approvalType === 'selfSelect'}
                      onChange={(e) => setApprovalType(e.target.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-sm text-gray-700">提交人自选</span>
                  </label>
                </div>
              </div>

              <div>
                <button
                  onClick={() => setShowUserPicker(true)}
                  disabled={approvalType !== 'specified'}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed rounded-lg text-sm font-medium transition-colors ${
                    approvalType === 'specified'
                      ? 'border-blue-500 text-blue-600 hover:bg-blue-50'
                      : 'border-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Users size={18} />
                  {selectedUsers.length > 0
                    ? `${selectedUsers.length} 位已选`
                    : '选择审批人'}
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <span className="text-sm text-gray-700">是否需按账套区分</span>
                  <button
                    onClick={() => setNeedAccountSet(!needAccountSet)}
                    className={`relative w-12 h-6 rounded-full transition-colors ${
                      needAccountSet ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                        needAccountSet ? 'left-7' : 'left-1'
                      }`}
                    ></span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md text-sm font-medium transition-colors"
            >
              取消
            </button>
            <button
              onClick={handleConfirm}
              className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              确定
            </button>
          </div>
        </div>
      </div>

      {showUserPicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
          <div className="bg-white rounded-lg shadow-xl w-[900px] max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h3 className="text-base font-semibold text-gray-900">选择用户</h3>
              <button
                onClick={() => setShowUserPicker(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={20} className="text-gray-500" />
              </button>
            </div>
            <div className="p-4">
              <div className="flex gap-4 h-[500px]">
                <div className="flex-1 flex flex-col border border-gray-200 rounded-lg overflow-hidden">
                  <div className="p-3 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        {paginatedLeftUsers.length}/{filteredLeftUsers.length} 项待选列表
                      </span>
                    </div>
                    <input
                      type="text"
                      value={leftSearch}
                      onChange={(e) => {
                        setLeftSearch(e.target.value);
                        setLeftPage(1);
                      }}
                      placeholder="请输入搜索内容"
                      className="w-full mt-2 px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div className="flex-1 overflow-y-auto">
                    <div className="min-w-full">
                      <table className="w-full table-fixed">
                        <thead className="bg-gray-50 sticky top-0">
                          <tr>
                            <th className="w-10 px-3 py-2 text-left">
                              <input
                                type="checkbox"
                                checked={isAllLeftSelected}
                                onChange={toggleLeftSelectAll}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                            </th>
                            <th className="w-20 px-3 py-2 text-left text-xs font-medium text-gray-500">工号</th>
                            <th className="w-24 px-3 py-2 text-left text-xs font-medium text-gray-500">账号</th>
                            <th className="w-20 px-3 py-2 text-left text-xs font-medium text-gray-500">姓名</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">角色</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {paginatedLeftUsers.map((user) => (
                            <tr
                              key={user.id}
                              className={`hover:bg-blue-50 cursor-pointer transition-colors ${
                                selectedUsers.includes(user.id) ? 'bg-blue-50' : ''
                              }`}
                            >
                              <td className="w-10 px-3 py-2.5">
                                <input
                                  type="checkbox"
                                  checked={selectedUsers.includes(user.id)}
                                  onChange={() => moveToRight(user.id)}
                                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                              </td>
                              <td className="w-20 px-3 py-2.5 text-sm text-gray-700 truncate">{user.empNo}</td>
                              <td className="w-24 px-3 py-2.5 text-sm text-gray-700 truncate">{user.account}</td>
                              <td className="w-20 px-3 py-2.5 text-sm text-gray-700 truncate">{user.name}</td>
                              <td className="px-3 py-2.5 text-sm text-gray-700 truncate">{user.role}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {paginatedLeftUsers.length === 0 && (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        暂无数据
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between px-4 py-2 border-t border-gray-200 bg-gray-50">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setLeftPage((p) => Math.max(1, p - 1))}
                        disabled={leftPage === 1}
                        className="p-1 text-gray-500 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      {Array.from({ length: Math.min(5, totalLeftPages) }, (_, i) => {
                        const pageNum = leftPage <= 3 ? i + 1 : totalLeftPages - 4 + i;
                        return (
                          <button
                            key={pageNum}
                            onClick={() => setLeftPage(pageNum)}
                            className={`w-6 h-6 text-sm rounded transition-colors ${
                              leftPage === pageNum
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-600 hover:bg-gray-200'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      <button
                        onClick={() => setLeftPage((p) => Math.min(totalLeftPages, p + 1))}
                        disabled={leftPage === totalLeftPages}
                        className="p-1 text-gray-500 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                    <div className="text-xs text-gray-500">
                      10 条/页
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-3">
                  <button
                    onClick={() => {
                      const visibleIds = paginatedLeftUsers.map((u) => u.id);
                      const notSelected = visibleIds.filter((id) => !selectedUsers.includes(id));
                      setSelectedUsers((prev) => [...new Set([...prev, ...notSelected])]);
                    }}
                    disabled={paginatedLeftUsers.length === 0 || isAllLeftSelected}
                    className="w-10 h-10 rounded border border-gray-300 bg-gray-50 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={moveAllToRight}
                    disabled={unselectedUsers.length === 0}
                    className="w-10 h-10 rounded border border-gray-300 bg-gray-50 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight size={16} className="text-gray-600" />
                    <ChevronRight size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={moveAllToLeft}
                    disabled={selectedUsers.length === 0}
                    className="w-10 h-10 rounded border border-gray-300 bg-gray-50 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={16} className="text-gray-600" />
                    <ChevronLeft size={16} className="text-gray-600" />
                  </button>
                  <button
                    onClick={() => {
                      const visibleIds = filteredRightUsers.map((u) => u.id);
                      setSelectedUsers((prev) => prev.filter((id) => !visibleIds.includes(id)));
                    }}
                    disabled={filteredRightUsers.length === 0}
                    className="w-10 h-10 rounded border border-gray-300 bg-gray-50 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={16} className="text-gray-600" />
                  </button>
                </div>

                <div className="flex-1 flex flex-col border border-gray-200 rounded-lg overflow-hidden">
                  <div className="p-3 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        {filteredRightUsers.length} 项已选列表
                      </span>
                    </div>
                    <input
                      type="text"
                      value={rightSearch}
                      onChange={(e) => setRightSearch(e.target.value)}
                      placeholder="请输入搜索内容"
                      className="w-full mt-2 px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div className="flex-1 overflow-y-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="w-10 px-3 py-2 text-left">
                            <input
                              type="checkbox"
                              checked={filteredRightUsers.length > 0 && filteredRightUsers.length === selectedUsers.length}
                              onChange={() => {
                                if (filteredRightUsers.length === selectedUsers.length) {
                                  setSelectedUsers([]);
                                } else {
                                  setSelectedUsers(filteredRightUsers.map((u) => u.id));
                                }
                              }}
                              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">工号</th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">账号</th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">姓名</th>
                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">角色</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredRightUsers.map((user) => (
                          <tr
                            key={user.id}
                            className="hover:bg-red-50 cursor-pointer transition-colors"
                          >
                            <td className="w-10 px-3 py-2">
                              <input
                                type="checkbox"
                                checked={selectedUsers.includes(user.id)}
                                onChange={() => moveToLeft(user.id)}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                              />
                            </td>
                            <td className="px-3 py-2 text-sm text-gray-700">{user.empNo}</td>
                            <td className="px-3 py-2 text-sm text-gray-700">{user.account}</td>
                            <td className="px-3 py-2 text-sm text-gray-700">{user.name}</td>
                            <td className="px-3 py-2 text-sm text-gray-700">{user.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredRightUsers.length === 0 && (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        暂无数据
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between px-4 py-2 border-t border-gray-200 bg-gray-50">
                    <div className="flex items-center gap-1">
                      <button
                        disabled
                        className="p-1 text-gray-300 rounded disabled:cursor-not-allowed"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <span className="text-xs text-gray-500 px-2">1</span>
                      <button
                        disabled
                        className="p-1 text-gray-300 rounded disabled:cursor-not-allowed"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                    <div className="text-xs text-gray-500">
                      10 条/页
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-4 py-3 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowUserPicker(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md text-sm font-medium transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => setShowUserPicker(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                确认
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
