import React, { useState, useMemo } from 'react';
import { Search, RefreshCw, Plus, Eye, Power, Edit2, Trash2 } from 'lucide-react';
import { useFlowStore } from '../store/flowStore';
import { FLOW_BELONG_OPTIONS, FLOW_TYPE_OPTIONS, FLOW_STATUS_OPTIONS } from '../types/flow';

interface FlowListProps {
  onNewFlow: () => void;
  onViewFlow: (flowId: string) => void;
}

export const FlowList: React.FC<FlowListProps> = ({ onNewFlow, onViewFlow }) => {
  const { flows, toggleFlowStatus, deleteFlow } = useFlowStore();
  const [filters, setFilters] = useState({
    name: '',
    belong: '',
    type: '',
    status: 'all',
  });
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20,
  });

  const filteredFlows = useMemo(() => {
    return flows.filter((flow) => {
      if (filters.name && !flow.flowName.includes(filters.name)) return false;
      if (filters.belong && flow.flowBelong !== filters.belong) return false;
      if (filters.type && flow.flowType !== filters.type) return false;
      if (filters.status !== 'all' && flow.status !== filters.status) return false;
      return true;
    });
  }, [flows, filters]);

  const total = filteredFlows.length;
  const paginatedFlows = useMemo(() => {
    const start = (pagination.page - 1) * pagination.pageSize;
    return filteredFlows.slice(start, start + pagination.pageSize);
  }, [filteredFlows, pagination]);

  const handleReset = () => {
    setFilters({ name: '', belong: '', type: '', status: 'all' });
    setPagination({ page: 1, pageSize: 20 });
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'enabled':
        return '启用';
      case 'disabled':
        return '停用';
      case 'draft':
        return '草稿';
      case 'published':
        return '已发布';
      default:
        return status;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'enabled':
        return 'text-green-600 bg-green-50';
      case 'disabled':
        return 'text-gray-600 bg-gray-100';
      case 'draft':
        return 'text-orange-600 bg-orange-50';
      case 'published':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getBelongLabel = (belong: string) => {
    const option = FLOW_BELONG_OPTIONS.find((o) => o.value === belong);
    return option?.label || belong;
  };

  const getTypeLabel = (type: string) => {
    const option = FLOW_TYPE_OPTIONS.find((o) => o.value === type);
    return option?.label || type;
  };

  return (
    <div className="flex-1 bg-white p-6 overflow-auto">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-4">流程管理</h1>
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 w-16">流程名称</label>
              <input
                type="text"
                placeholder="请输入流程名称"
                value={filters.name}
                onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm w-64 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 w-16">流程归属</label>
              <select
                value={filters.belong}
                onChange={(e) => setFilters({ ...filters, belong: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm w-48 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="">请选择流程归属</option>
                {FLOW_BELONG_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 w-16">流程类型</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm w-48 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                <option value="">请选择流程类型</option>
                {FLOW_TYPE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700 w-16">流程状态</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm w-36 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              >
                {FLOW_STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPagination({ ...pagination, page: 1 })}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                <Search size={16} />
                查询
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                <RefreshCw size={16} />
                重置
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-4">
          <button
            onClick={onNewFlow}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus size={16} />
            新建流程
          </button>
        </div>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">流程定义ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">流程名称</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">流程归属</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">流程类型</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">创建人</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">创建时间</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedFlows.map((flow) => (
                <tr key={flow.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-mono text-xs">
                    {flow.flowCode}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-900">{flow.flowName}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusClass(flow.status)}`}>
                        {getStatusLabel(flow.status)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getBelongLabel(flow.flowBelong)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getTypeLabel(flow.flowType)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{flow.creator}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{flow.createTime}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {flow.status === 'disabled' ? (
                        <>
                          <button
                            onClick={() => onViewFlow(flow.id)}
                            className="flex items-center gap-1 px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-md text-sm transition-colors"
                          >
                            <Edit2 size={14} />
                            编辑
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('确定要删除此流程吗？')) {
                                deleteFlow(flow.id);
                              }
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-md text-sm transition-colors"
                          >
                            <Trash2 size={14} />
                            删除
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => onViewFlow(flow.id)}
                            className="flex items-center gap-1 px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-md text-sm transition-colors"
                          >
                            <Eye size={14} />
                            查看
                          </button>
                          <button
                            onClick={() => toggleFlowStatus(flow.id)}
                            className="flex items-center gap-1 px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm transition-colors"
                          >
                            <Power size={14} />
                            {flow.status === 'enabled' || flow.status === 'published' ? '停用' : '启用'}
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {paginatedFlows.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-gray-500">暂无数据</p>
            </div>
          )}
        </div>

        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-gray-500">
            共 {total} 条
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPagination((p) => ({ ...p, page: Math.max(1, p.page - 1) }))}
              disabled={pagination.page === 1}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              上一页
            </button>
            <span className="text-sm text-gray-700">
              第 {pagination.page} 页
            </span>
            <button
              onClick={() => setPagination((p) => ({ ...p, page: Math.min(Math.ceil(total / p.pageSize), p.page + 1) }))}
              disabled={pagination.page >= Math.ceil(total / pagination.pageSize)}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
              下一页
            </button>
            <select
              value={pagination.pageSize}
              onChange={(e) => setPagination({ ...pagination, pageSize: Number(e.target.value), page: 1 })}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
            >
              <option value={10}>10条/页</option>
              <option value={20}>20条/页</option>
              <option value={50}>50条/页</option>
              <option value={100}>100条/页</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
