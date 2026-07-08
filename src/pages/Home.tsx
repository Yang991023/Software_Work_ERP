import React, { useState, useEffect, useCallback } from 'react';
import { Bell, ChevronRight, ChevronLeft } from 'lucide-react';
import { useNotification, SharedItem } from '../store/notificationStore';

interface HomeProps {
  onNavigate: (key: string) => void;
}

// 轮播图数据（蓝色系）
const carouselSlides = [
  {
    title: '智管企业 数创价值',
    subtitle: '智能办公新体验 让管理更轻松',
    badge: 'AI',
    bg: 'from-blue-500/5 via-blue-400/10 to-indigo-500/5',
    badgeBg: 'from-blue-500 to-indigo-600',
  },
  {
    title: '数字化转型 高效办公',
    subtitle: '一站式企业管理平台 助力业务增长',
    badge: 'NEW',
    bg: 'from-sky-500/5 via-sky-400/10 to-blue-500/5',
    badgeBg: 'from-sky-500 to-blue-600',
  },
  {
    title: '智能审批 快速响应',
    subtitle: 'AI辅助审批流程 大幅提升处理效率',
    badge: 'AI',
    bg: 'from-blue-400/5 via-indigo-400/10 to-blue-600/5',
    badgeBg: 'from-blue-600 to-indigo-500',
  },
  {
    title: '数据驱动 智慧决策',
    subtitle: '实时数据看板 洞察业务趋势',
    badge: 'DATA',
    bg: 'from-indigo-400/5 via-blue-400/10 to-sky-500/5',
    badgeBg: 'from-indigo-500 to-blue-500',
  },
];

// 最近访问的应用列表（10个，蓝色系）
const recentApps = [
  { name: '待办任务', color: 'bg-blue-500' },
  { name: '流程管理', color: 'bg-sky-500' },
  { name: '我的待办', color: 'bg-indigo-500' },
  { name: '我的通知', color: 'bg-blue-600' },
  { name: '菜单管理', color: 'bg-sky-600' },
  { name: '提示词管理', color: 'bg-indigo-400' },
  { name: '字典管理', color: 'bg-blue-400' },
  { name: '参数管理', color: 'bg-cyan-500' },
  { name: '角色管理', color: 'bg-sky-400' },
  { name: '数据权限', color: 'bg-indigo-600' },
];

// 常用功能的快捷入口（蓝色系）
const quickFeatures = [
  { name: '审批', color: 'bg-blue-500' },
  { name: 'OA', color: 'bg-sky-500' },
  { name: '报表', color: 'bg-indigo-500' },
  { name: '双功能', color: 'bg-blue-600' },
];

// 判断状态的颜色样式
const statusBadgeClass = (statusText: string) => {
  if (/待|未|pending|unread/i.test(statusText)) return 'bg-amber-50 text-amber-700 border-amber-200';
  if (/处理|processing|审批中/i.test(statusText)) return 'bg-blue-50 text-blue-700 border-blue-200';
  if (/完成|已|approved|completed|read/i.test(statusText)) return 'bg-green-50 text-green-700 border-green-200';
  if (/驳回|reject/i.test(statusText)) return 'bg-red-50 text-red-700 border-red-200';
  return 'bg-gray-50 text-gray-700 border-gray-200';
};

// 单条数据项的展示组件
const DataItem: React.FC<{ item: SharedItem; onClick: () => void }> = ({ item, onClick }) => (
  <div
    onClick={onClick}
    className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors"
  >
    <div className="flex items-start gap-2">
      <span className="flex-shrink-0 mt-1.5">
        {!item.isRead && <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full" />}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span className={`text-xs truncate ${!item.isRead ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
            {item.title}
          </span>
          <span className={`text-[9px] px-1 py-0.5 rounded border flex-shrink-0 ${statusBadgeClass(item.statusText)}`}>
            {item.statusText}
          </span>
        </div>
        <p className="text-[11px] text-gray-500 mb-1.5 line-clamp-1">{item.content}</p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-400">{item.application}</span>
          <span className="text-[10px] text-gray-400">{item.time}</span>
        </div>
      </div>
    </div>
  </div>
);

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { todoItems, applicationItems, notificationItems, markAsRead } = useNotification();
  const [activeTab, setActiveTab] = useState<'todo' | 'application'>('todo');

  // 轮播图状态
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = carouselSlides.length;

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  }, [totalSlides]);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  }, [totalSlides]);

  // 自动轮播 - 每5秒切换
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const handleMoreTodo = () => onNavigate('myTodo');
  const handleMoreNotice = () => onNavigate('myNotice');
  const handleOpenTodo = () => onNavigate('myTodo');
  const handleOpenNotice = () => onNavigate('myNotice');

  const currentItems = activeTab === 'todo' ? todoItems : applicationItems;
  const currentCategory = activeTab === 'todo' ? 'todo' : 'application';

  return (
    <div className="home-page flex-1 overflow-auto p-4">
      <div className="flex gap-4">
        {/* 左侧主要内容区 */}
        <div className="flex-1 space-y-4">

          {/* 最近访问 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <span className="text-sm font-semibold text-gray-800">最近访问</span>
            </div>
            <div className="grid grid-cols-5 gap-3 p-4">
              {recentApps.map((app) => (
                <div
                  key={app.name}
                  className="flex flex-col items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <div className={`w-10 h-10 rounded-xl ${app.color} flex items-center justify-center shadow-sm`}>
                    <div className="w-3 h-3 rounded-sm bg-white/80" />
                  </div>
                  <span className="text-xs text-gray-700">{app.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 轮播图横幅 */}
          <div className="relative rounded-lg shadow-sm border border-gray-100 overflow-hidden bg-white">
            {/* 轮播内容区域 */}
            <div className="relative overflow-hidden" style={{ height: '110px' }}>
              {carouselSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 flex items-center justify-between px-8 transition-all duration-700 ease-in-out ${
                    index === currentSlide
                      ? 'opacity-100 translate-x-0 z-10'
                      : index < currentSlide
                      ? 'opacity-0 -translate-x-full z-0'
                      : 'opacity-0 translate-x-full z-0'
                  } bg-gradient-to-r ${slide.bg}`}
                >
                  <div className="flex flex-col gap-1.5">
                    <h2 className="text-lg font-bold text-gray-800">{slide.title}</h2>
                    <p className="text-xs text-gray-600">{slide.subtitle}</p>
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br ${slide.badgeBg} flex items-center justify-center shadow-lg">
                    <span className="text-white text-sm font-bold">{slide.badge}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 左右箭头导航 */}
            <button
              onClick={goToPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-blue-600 transition-colors z-20"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center text-gray-600 hover:text-blue-600 transition-colors z-20"
            >
              <ChevronRight size={16} />
            </button>

            {/* 底部指示器 */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
              {carouselSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'w-6 h-1.5 bg-blue-600'
                      : 'w-1.5 h-1.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 待处理 / 我的申请 内容区 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('todo')}
                  className={`text-sm font-medium transition-colors ${activeTab === 'todo' ? 'text-blue-600 border-b-2 border-blue-600 pb-2 -mb-3' : 'text-gray-600 hover:text-gray-900 pb-2 -mb-3'}`}
                >
                  待处理
                </button>
                <button
                  onClick={() => setActiveTab('application')}
                  className={`text-sm font-medium transition-colors ${activeTab === 'application' ? 'text-blue-600 border-b-2 border-blue-600 pb-2 -mb-3' : 'text-gray-600 hover:text-gray-900 pb-2 -mb-3'}`}
                >
                  我的申请
                </button>
              </div>
              <button
                onClick={handleMoreTodo}
                className="text-xs text-gray-500 hover:text-blue-600 flex items-center gap-0.5 transition-colors"
              >
                更多
                <ChevronRight size={12} />
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {currentItems.length > 0 ? (
                currentItems.slice(0, 5).map((item) => (
                  <DataItem
                    key={item.id}
                    item={item}
                    onClick={() => markAsRead(currentCategory, item.id)}
                  />
                ))
              ) : (
                <div className="py-12 text-center">
                  <p className="text-xs text-gray-400">暂无数据</p>
                </div>
              )}
            </div>

            {currentItems.length > 5 && (
              <div
                onClick={handleMoreTodo}
                className="px-4 py-2.5 text-center hover:bg-gray-50 cursor-pointer transition-colors border-t border-gray-100"
              >
                <span className="text-xs text-blue-600 hover:text-blue-700">查看更多</span>
              </div>
            )}
          </div>
        </div>

        {/* 右侧栏 */}
        <div className="w-80 space-y-4">

          {/* 用户卡片 - 仅保留欢迎语和3个统计数字 */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700 rounded-lg shadow-sm text-white overflow-hidden">
            <div className="p-4">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold">庞绪洋，晚上好！</h3>
                  <p className="text-xs text-blue-100 mt-1">2026-07-07 周二</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="text-xs font-bold">庞</span>
                </div>
              </div>

              {/* 三个统计数字 */}
              <div className="flex gap-2">
                <div
                  onClick={handleOpenTodo}
                  className="flex-1 bg-white/10 hover:bg-white/15 rounded-lg p-3 cursor-pointer transition-colors"
                >
                  <p className="text-xl font-bold text-center">{todoItems.length}</p>
                  <p className="text-xs text-center text-blue-100 mt-1">待处理</p>
                </div>
                <div
                  onClick={handleOpenTodo}
                  className="flex-1 bg-white/10 hover:bg-white/15 rounded-lg p-3 cursor-pointer transition-colors"
                >
                  <p className="text-xl font-bold text-center">{applicationItems.length}</p>
                  <p className="text-xs text-center text-blue-100 mt-1">我的申请</p>
                </div>
                <div
                  onClick={handleOpenNotice}
                  className="flex-1 bg-white/10 hover:bg-white/15 rounded-lg p-3 cursor-pointer transition-colors"
                >
                  <p className="text-xl font-bold text-center">{notificationItems.length}</p>
                  <p className="text-xs text-center text-blue-100 mt-1">通知</p>
                </div>
              </div>
            </div>
          </div>

          {/* 通知卡片 - 独立展示未读通知 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <div className="flex items-center gap-1.5">
                <Bell size={14} className="text-gray-600" />
                <span className="text-sm font-semibold text-gray-800">通知</span>
              </div>
              <button
                onClick={handleMoreNotice}
                className="text-xs text-gray-500 hover:text-blue-600 flex items-center gap-0.5 transition-colors"
              >
                更多
                <ChevronRight size={12} />
              </button>
            </div>
            <div className="p-3">
              {(() => {
                const unreadNotifications = notificationItems.filter(i => !i.isRead).slice(0, 5);
                if (unreadNotifications.length > 0) {
                  return (
                    <ul className="space-y-1.5">
                      {unreadNotifications.map((item) => (
                        <li
                          key={item.id}
                          onClick={() => markAsRead('notification', item.id)}
                          className="flex items-start gap-2 p-2 rounded-md hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0 mt-1.5" />
                          <span className="text-xs text-gray-700 line-clamp-1 flex-1">{item.title}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return <p className="text-xs text-gray-400 text-center py-3">暂无未读通知</p>;
              })()}
            </div>
          </div>

          {/* 常用功能 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <span className="text-sm font-semibold text-gray-800">常用功能</span>
            </div>
            <div className="p-4">
              <div className="flex gap-3 mb-3">
                {quickFeatures.map((feat) => (
                  <div
                    key={feat.name}
                    className="flex flex-col items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <div className={`w-9 h-9 rounded-xl ${feat.color} flex items-center justify-center shadow-sm`}>
                      <div className="w-3 h-3 rounded-sm bg-white/80" />
                    </div>
                    <span className="text-[10px] text-gray-600">{feat.name}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-400 mb-3">当前无数据，去新建我的功能吧~</p>
                <button className="px-6 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-md transition-colors">
                  自定义
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
