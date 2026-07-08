import React, { useState, useMemo } from 'react';
import { Search, Plus, MoreVertical, Eye, Pause, Edit3, Trash2, FileText } from 'lucide-react';
import Pagination from '../components/Pagination';

// 流程归属（与归属应用一致）
const applicationOptions = [
  '基础底座', '基础数据', '开发中心', '应付', '采购', '成本',
  '子分类账', '总账', '工程', '资产', '收入', '结算', '应收', '指挥调度', '运维运营'
];

// 流程状态
const statusOptions = ['草稿', '已发布', '停用'];

// 流程类型
const typeOptions = ['人事管理', '采购管理', '合同管理', '资产管理', '财务管理', '项目管理', '报销管理'];

// 流程数据接口
interface ProcessItem {
  id: string;
  definitionId: string;
  name: string;
  application: string;
  type: string;
  creator: string;
  createTime: string;
  status: '草稿' | '已发布' | '停用';
}

// Mock 数据
const mockProcessList: ProcessItem[] = [
  { id: '1', definitionId: 'FLOW_AAC_MC_SubmitA01', name: '提交资产财务调整审批', application: '资产', type: '合同管理', creator: 'ZMM001', createTime: '2026-03-14 10:35:28', status: '已发布' },
  { id: '2', definitionId: 'FLOW_ORDER_RETURN_AP', name: '采购订单返单', application: '采购', type: '采购管理', creator: 'chensiyu', createTime: '2026-07-02 18:11:02', status: '已发布' },
  { id: '3', definitionId: 'FLOW_APP_POF_FRM_DEL', name: '采购订单交货单', application: '采购', type: '采购管理', creator: 'chensiyu', createTime: '2026-07-02 18:10:15', status: '已发布' },
  { id: '4', definitionId: 'FLOW_APP_POF_FRM_RECE', name: '采购订单收货单', application: '采购', type: '采购管理', creator: 'chensiyu', createTime: '2026-07-02 18:08:59', status: '已发布' },
  { id: '5', definitionId: 'FLOW_BDSE314BFBA403D', name: '序列配置新建&变更审批', application: '基础数据', type: '人事管理', creator: 'zhangkaixiang', createTime: '2026-05-29 10:37:12', status: '已发布' },
  { id: '6', definitionId: 'FLOW_POC_PMC_Adjust_SP', name: '调整项目信息审批', application: '工程', type: '项目管理', creator: 'fengyongjun', createTime: '2026-12-31 18:50:13', status: '停用' },
  { id: '7', definitionId: 'FLOW_AAC_MMC_SubmitA02', name: '报销审批单', application: '应收', type: '报销管理', creator: 'admin', createTime: '2026-03-19 16:24:32', status: '草稿' },
  { id: '8', definitionId: 'FLOW_TRANSACTION_AVG_COST', name: '平均成本调整申请单', application: '成本', type: '财务管理', creator: 'liuhao', createTime: '2026-08-22 16:24:58', status: '已发布' },
  { id: '9', definitionId: 'FLOW_AAC_MMC_SubmitA03', name: '资产拆分流程审批', application: '资产', type: '合同管理', creator: 'admin', createTime: '2026-03-16 10:53:30', status: '已发布' },
  { id: '10', definitionId: 'FLOW_AAC_MMC_SubmitA04', name: '提交流程回单审批', application: '资产', type: '合同管理', creator: 'admin', createTime: '2026-03-18 14:42:47', status: '已发布' },
  { id: '11', definitionId: 'FLOW_AAC_MMC_SubmitA05', name: '资产新增', application: '资产', type: '合同管理', creator: 'admin', createTime: '2026-05-17 09:33:38', status: '已发布' },
  { id: '12', definitionId: 'FLOW_AAC_MMC_SubmitA06', name: '资产合并流程审批', application: '资产', type: '合同管理', creator: 'admin', createTime: '2026-03-18 10:56:50', status: '已发布' },
  { id: '13', definitionId: 'FLOW_FMC_PCC_AddProj', name: '新增项目支出预算审批', application: '工程', type: '项目管理', creator: 'fengyongjun', createTime: '2026-12-31 18:54:25', status: '已发布' },
  { id: '14', definitionId: 'FLOW_AAC_MMC_SubmitA07', name: '资产变更流程审批', application: '资产', type: '合同管理', creator: 'chensiyu', createTime: '2026-03-15 14:23:15', status: '已发布' },
  { id: '15', definitionId: 'FLOW_AAC_MMC_SubmitA08', name: '资产调拨流程审批', application: '资产', type: '合同管理', creator: 'chensiyu', createTime: '2026-03-14 10:45:28', status: '已发布' },
];

export const ProcessManagement: React.FC = () => {
  const [nameSearch, setNameSearch] = useState('');
  const [applicationFilter, setApplicationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [editingId, setEditingId] = useState<string | null>(null);

  // 筛选数据
  const filteredList = useMemo(() => {
    return mockProcessList.filter((item) => {
      if (nameSearch.trim() && !item.name.includes(nameSearch.trim()) && !item.definitionId.includes(nameSearch.trim())) return false;
      if (applicationFilter && item.application !== applicationFilter) return false;
      if (typeFilter && item.type !== typeFilter) return false;
      if (statusFilter && item.status !== statusFilter) return false;
      return true;
    });
  }, [nameSearch, applicationFilter, typeFilter, statusFilter]);

  // 当前页数据
  const pageData = useMemo(() => {
    const start = (pageNum - 1) * pageSize;
    return filteredList.slice(start, start + pageSize);
  }, [filteredList, pageNum, pageSize]);

  // 查询
  const handleSearch = () => {
    setPageNum(1);
  };

  // 重置
  const handleReset = () => {
    setNameSearch('');
    setApplicationFilter('');
    setTypeFilter('');
    setStatusFilter('');
    setPageNum(1);
  };

  // 状态渲染
  const renderStatus = (status: string) => {
    const styleMap: Record<string, string> = {
      '草稿': 'bg-gray-100 text-gray-700',
      '已发布': 'bg-blue-100 text-blue-700',
      '停用': 'bg-red-100 text-red-700',
    };
    return (
      <span className={`text-xs px-2 py-0.5 rounded ${styleMap[status] || 'bg-gray-100 text-gray-700'}`}>
        {status}
      </span>
    );
  };

  // 切换编辑菜单
  const toggleMenu = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="process-management flex-1 overflow-auto p-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        {/* 顶部标题栏 */}
        <div className="px-4 py-2 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>流程管理</span>
            <span>/</span>
            <span className="text-gray-700 font-medium">流程管理</span>
          </div>
        </div>

        {/* 筛选区域 */}
        <div className="grid grid-cols-4 gap-4 p-4 border-b border-gray-100">
          {/* 流程名称 */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap w-20">流程名称</label>
            <div className="flex-1 relative">
              <input
                type="text"
                value={nameSearch}
                onChange={(e) => setNameSearch(e.target.value)}
                placeholder="请输入流程名称"
                className="w-full pl-3 pr-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm"
              />
            </div>
          </div>

          {/* 流程归属 */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap w-20">流程归属</label>
            <div className="flex-1 relative">
              <select
                value={applicationFilter}
                onChange={(e) => setApplicationFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm bg-white appearance-none pr-8"
              >
                <option value="">请选择流程归属</option>
                {applicationOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
            </div>
          </div>

          {/* 流程类型 */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap w-20">流程类型</label>
            <div className="flex-1 relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm bg-white appearance-none pr-8"
              >
                <option value="">请选择流程类型</option>
                {typeOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
            </div>
          </div>

          {/* 流程状态 */}
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap w-20">流程状态</label>
            <div className="flex-1 relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 text-sm bg-white appearance-none pr-8"
              >
                <option value="">全部</option>
                {statusOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
            </div>
          </div>
        </div>

        {/* 操作按钮区 */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 bg-gray-50/30">
          <div className="flex items-center gap-2">
            <button
              onClick={handleSearch}
              className="px-4 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1"
            >
              <Search size={12} />
              查询
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 text-xs font-medium rounded-md hover:bg-gray-50 transition-colors"
            >
              重置
            </button>
          </div>
          <button
            onClick={() => alert('新建流程')}
            className="px-4 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1"
          >
            <Plus size={12} />
            新建流程
          </button>
        </div>

        {/* 数据表格 */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-xs border-b border-gray-100">
                <th className="px-4 py-2.5 text-left font-medium w-8">
                  <input type="checkbox" className="rounded border-gray-300" />
                </th>
                <th className="px-4 py-2.5 text-left font-medium">流程定义ID</th>
                <th className="px-4 py-2.5 text-left font-medium">流程名称</th>
                <th className="px-4 py-2.5 text-left font-medium">流程归属</th>
                <th className="px-4 py-2.5 text-left font-medium">流程类型</th>
                <th className="px-4 py-2.5 text-left font-medium">创建人</th>
                <th className="px-4 py-2.5 text-left font-medium">创建时间</th>
                <th className="px-4 py-2.5 text-left font-medium">状态</th>
                <th className="px-4 py-2.5 text-left font-medium">操作</th>
              </tr>
            </thead>
            <tbody>
              {pageData.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-16 text-center text-gray-400 text-sm">
                    暂无数据
                  </td>
                </tr>
              ) : (
                pageData.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-700 font-mono">{item.definitionId}</td>
                    <td className="px-4 py-3 text-xs text-gray-800 font-medium">{item.name}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{item.application}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{item.type}</td>
                    <td className="px-4 py-3 text-xs text-gray-600">{item.creator}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">{item.createTime}</td>
                    <td className="px-4 py-3">{renderStatus(item.status)}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => alert(`查看: ${item.name}`)}
                          className="text-xs text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-0.5"
                        >
                          <Eye size={11} />
                          查看
                        </button>
                        {item.status !== '停用' ? (
                          <button
                            onClick={() => alert(`停用: ${item.name}`)}
                            className="text-xs text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-0.5"
                          >
                            <Pause size={11} />
                            停用
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => alert(`编辑: ${item.name}`)}
                              className="text-xs text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-0.5"
                            >
                              <Edit3 size={11} />
                              编辑
                            </button>
                            <button
                              onClick={() => {
                                if (confirm(`确认删除: ${item.name}？`)) alert('删除成功');
                              }}
                              className="text-xs text-red-500 hover:text-red-600 transition-colors flex items-center gap-0.5"
                            >
                              <Trash2 size={11} />
                              删除
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* 分页 */}
        <Pagination
          total={filteredList.length}
          pageNum={pageNum}
          pageSize={pageSize}
          onPageChange={setPageNum}
          onPageSizeChange={(s) => { setPageSize(s); setPageNum(1); }}
        />
      </div>
    </div>
  );
};

export default ProcessManagement;
