import React, { useState, useMemo } from 'react';
import {
  Search,
  Clock,
  ChevronDown,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useNotification, ItemCategory } from '../store/notificationStore';
import Pagination from '../components/Pagination';

type TodoTab = 'application' | 'approval';

export const MyTodo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TodoTab>('approval');
  const [searchTopic, setSearchTopic] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [appFilter, setAppFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'latest' | 'earliest'>('latest');
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const { todoItems, applicationItems, markAsRead, openItem } = useNotification();

  const sourceList = activeTab === 'approval' ? todoItems : applicationItems;
  const sourceCategory: ItemCategory = activeTab === 'approval' ? 'todo' : 'application';
  const tabTitle = activeTab === 'approval' ? '我的审批' : '我的申请';

  // Build unique applications for dropdown
  const applicationOptions = useMemo(() => {
    const set = new Set<string>();
    [...todoItems, ...applicationItems].forEach((i) => set.add(i.application));
    return Array.from(set);
  }, [todoItems, applicationItems]);

  const statusOptions = useMemo(() => {
    const set = new Set<string>();
    sourceList.forEach((i) => set.add(i.statusText));
    return Array.from(set);
  }, [sourceList]);

  const filtered = useMemo(() => {
    let list = [...sourceList];
    if (searchTopic.trim()) {
      const kw = searchTopic.trim().toLowerCase();
      list = list.filter(
        (i) =>
          i.title.toLowerCase().includes(kw) ||
          i.content.toLowerCase().includes(kw),
      );
    }
    if (statusFilter !== 'all') {
      list = list.filter((i) => i.statusText === statusFilter);
    }
    if (appFilter !== 'all') {
      list = list.filter((i) => i.application === appFilter);
    }
    if (sortOrder === 'latest') {
      list = list; // already seeded in chronological order - keep original
    } else {
      list = [...list].reverse();
    }
    return list;
  }, [sourceList, searchTopic, statusFilter, appFilter, sortOrder]);

  const paginated = useMemo(
    () => filtered.slice((pageNum - 1) * pageSize, pageNum * pageSize),
    [filtered, pageNum, pageSize],
  );

  const total = filtered.length;

  const unreadCount = filtered.filter((i) => !i.isRead).length;
  const totalCount = filtered.length;

  const badgeText = (s: string) => {
    if (/待|未|pending|unread/i.test(s)) return 'bg-amber-50 text-amber-700 border-amber-200';
    if (/处理|processing/i.test(s)) return 'bg-blue-50 text-blue-700 border-blue-200';
    if (/完成|已|approved|completed|read/i.test(s)) return 'bg-green-50 text-green-700 border-green-200';
    if (/驳回|reject/i.test(s)) return 'bg-red-50 text-red-700 border-red-200';
    return 'bg-gray-50 text-gray-700 border-gray-200';
  };

  return (
    <div className="my-todo-page flex-1 overflow-auto p-4">
      <div className="flex items-center gap-2 mb-4 border-b border-gray-200 bg-white rounded-t-lg px-4 -mx-4 -mt-4">
        {[
          { id: 'application' as TodoTab, label: '我的申请' },
          { id: 'approval' as TodoTab, label: '我的审批' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setPageNum(1);
            }}
            className={`relative py-3 px-1 text-sm transition-colors ${
              activeTab === tab.id ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
          </button>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-50 via-blue-50/80 to-sky-50 rounded-lg p-5 mb-4 border border-blue-100/50">
        <div className="text-sm font-medium text-gray-700 mb-4">{tabTitle}</div>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">全部</p>
              <p className="text-2xl font-bold text-gray-800">{totalCount}</p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">未读</p>
              <p className="text-2xl font-bold text-gray-800">{unreadCount}</p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-100">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">已读</p>
              <p className="text-2xl font-bold text-gray-800">{totalCount - unreadCount}</p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path d="M9 16.17l-4.17-4.17L3.41 13.41 9 19l12-12-1.41-1.41L9 16.17z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="grid grid-cols-3 gap-4 p-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap w-12">主题</label>
            <div className="flex-1 relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input
                type="text"
                value={searchTopic}
                onChange={(e) => {
                  setSearchTopic(e.target.value);
                  setPageNum(1);
                }}
                placeholder="待办主题"
                className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap w-12">状态</label>
            <div className="flex-1 relative">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPageNum(1);
                }}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white appearance-none pr-8"
              >
                <option value="all">全部</option>
                {statusOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-gray-600 whitespace-nowrap w-12">归属应用</label>
            <div className="flex-1 relative">
              <select
                value={appFilter}
                onChange={(e) => {
                  setAppFilter(e.target.value);
                  setPageNum(1);
                }}
                className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm bg-white appearance-none pr-8"
              >
                <option value="all">全部应用</option>
                {applicationOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-gray-400" />
            <select
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value as 'latest' | 'earliest');
                setPageNum(1);
              }}
              className="text-xs text-gray-600 bg-transparent border-none focus:outline-none cursor-pointer appearance-none pr-4"
            >
              <option value="latest">最新在前</option>
              <option value="earliest">最早在前</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPageNum(1)}
              className="px-4 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-all flex items-center gap-1"
            >
              <Search size={14} />
              查询
            </button>
            <button
              onClick={() => {
                setSearchTopic('');
                setStatusFilter('all');
                setAppFilter('all');
                setSortOrder('latest');
                setPageNum(1);
              }}
              className="px-4 py-1.5 bg-white border border-gray-200 text-gray-600 text-xs font-medium rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 transition-all flex items-center gap-1"
            >
              <RotateCcw size={14} />
              重置
            </button>
          </div>
        </div>

        <div className="min-h-[320px]">
          {paginated.length > 0 ? (
            <ul className="divide-y divide-gray-100">
              {paginated.map((item) => (
                <li
                  key={item.id}
                  onClick={() => markAsRead(sourceCategory, item.id)}
                  className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex items-start gap-2">
                    <span className="flex-shrink-0 mt-2">
                      {!item.isRead && <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span className={`text-sm truncate ${!item.isRead ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
                          {item.title}
                        </span>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {item.isAiTriggered && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                              <Sparkles size={9} />
                              AI
                            </span>
                          )}
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${badgeText(item.statusText)}`}>
                            {item.statusText}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mb-1.5 line-clamp-1">{item.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">{item.application}</span>
                        <span className="text-xs text-gray-400">{item.time}</span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-16 text-center">
              <div className="w-20 h-20 mx-auto mb-4 text-gray-200">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                  <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z" />
                </svg>
              </div>
              <p className="text-sm text-gray-400">暂无数据</p>
            </div>
          )}
        </div>

        {total > 0 && (
          <Pagination
            total={total}
            pageNum={pageNum}
            pageSize={pageSize}
            onPageChange={setPageNum}
            onPageSizeChange={(s) => {
              setPageSize(s);
              setPageNum(1);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default MyTodo;
