import React, { useState, useRef, useEffect } from 'react';
import { Bell, Sparkles, ChevronRight } from 'lucide-react';
import { useNotification, ItemCategory } from '../store/notificationStore';

interface NotificationPanelProps {
  onNavigate: (page: string) => void;
}

type PanelTab = 'todo' | 'application' | 'notification';

const tabMeta: Record<PanelTab, { name: string; page: string; category: ItemCategory }> = {
  todo: { name: '待处理', page: 'myTodo', category: 'todo' },
  application: { name: '我的申请', page: 'myTodo', category: 'application' },
  notification: { name: '通知', page: 'myNotice', category: 'notification' },
};

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PanelTab>('todo');
  const panelRef = useRef<HTMLDivElement>(null);
  const { todoItems, applicationItems, notificationItems, markAsRead, getUnreadCount, openItem } = useNotification();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const getList = (tab: PanelTab) => {
    if (tab === 'todo') return todoItems;
    if (tab === 'application') return applicationItems;
    return notificationItems;
  };

  const handleViewMore = () => {
    const meta = tabMeta[activeTab];
    setIsOpen(false);
    onNavigate(meta.page);
  };

  const totalUnread = getUnreadCount('todo') + getUnreadCount('application') + getUnreadCount('notification');

  const items = getList(activeTab);

  return (
    <div className="relative" ref={panelRef}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative text-gray-400 hover:text-gray-600 transition-colors"
      >
        <Bell size={18} />
        {totalUnread > 0 && (
          <span className="absolute -top-1 -right-1 min-w-[14px] h-[14px] px-1 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center">
            {totalUnread > 99 ? '99+' : totalUnread}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-8 right-0 z-50 bg-white rounded-lg shadow-lg border border-gray-200 w-[520px] flex overflow-hidden">
          <div className="w-16 border-r border-gray-100 bg-gray-50 flex-shrink-0 flex flex-col">
            {(Object.keys(tabMeta) as PanelTab[]).map((tab) => {
              const meta = tabMeta[tab];
              const unread = getUnreadCount(meta.category);
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 flex items-center justify-center transition-colors ${
                    activeTab === tab
                      ? 'text-blue-600 font-medium bg-blue-50 border-r-2 border-r-blue-600'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-white'
                  }`}
                >
                  <div className="flex flex-col items-center gap-1.5">
                    <span
                      className="text-sm"
                      style={{ writingMode: 'vertical-rl', letterSpacing: '2px' }}
                    >
                      {meta.name}
                    </span>
                    {unread > 0 && (
                      <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full">
                        {unread > 99 ? '99+' : unread}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex-1 flex flex-col">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 flex-shrink-0">
              <span className="text-sm font-medium text-gray-800">{tabMeta[activeTab].name}</span>
              {items.length > 0 && (
                <span className="text-xs text-gray-500">共 {items.length} 条</span>
              )}
            </div>

            <div className="overflow-y-auto" style={{ maxHeight: '420px' }}>
              {items.length === 0 ? (
                <div className="py-16 text-center text-gray-400 text-sm">暂无数据</div>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      onClick={() => openItem(item.category, item.id)}
                      className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-start gap-2">
                        <span className="flex-shrink-0 mt-2">
                          {!item.isRead ? (
                            <span className="inline-block w-1.5 h-1.5 bg-red-500 rounded-full" />
                          ) : (
                            <span className="inline-block w-1.5 h-1.5" />
                          )}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <span
                              className={`text-sm truncate ${
                                !item.isRead ? 'text-gray-900 font-medium' : 'text-gray-700'
                              }`}
                            >
                              {item.title}
                            </span>
                            <div className="flex items-center gap-1 flex-shrink-0">
                              {item.isAiTriggered && (
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                                  <Sparkles size={9} />
                                  AI
                                </span>
                              )}
                              <span
                                className={`text-[10px] px-1.5 py-0.5 rounded border ${
                                  /待|未|pending|unread/i.test(item.statusText)
                                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                                    : /处理|processing/i.test(item.statusText)
                                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                                    : /完成|已|approved|completed|read/i.test(item.statusText)
                                    ? 'bg-green-50 text-green-700 border-green-200'
                                    : /驳回|reject/i.test(item.statusText)
                                    ? 'bg-red-50 text-red-700 border-red-200'
                                    : 'bg-gray-50 text-gray-700 border-gray-200'
                                }`}
                              >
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
              )}
            </div>

            <div className="border-t border-gray-100 bg-white flex-shrink-0">
              <button
                onClick={handleViewMore}
                className="w-full py-3 text-sm text-blue-600 hover:bg-blue-50 transition-colors flex items-center justify-center gap-1 font-medium"
              >
                查看更多
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;
