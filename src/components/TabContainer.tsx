import React, { useState } from 'react';

interface Tab {
  id: string;
  title: string;
}

interface TabContainerProps {
  initialTabs?: Tab[];
  children?: React.ReactNode;
}

export const TabContainer: React.FC<TabContainerProps> = ({ initialTabs = [], children }) => {
  const [tabs, setTabs] = useState<Tab[]>(initialTabs.length > 0 ? initialTabs : [
    { id: 'collection-order', title: '收款单管理' },
  ]);
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || '');
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const addTab = (newTab: Omit<Tab, 'id'> & { id?: string }) => {
    const id = newTab.id || `tab-${Date.now()}`;
    if (!tabs.find(t => t.id === id)) {
      setTabs(prev => [...prev, { ...newTab, id }]);
      setActiveTab(id);
    } else {
      setActiveTab(id);
    }
  };

  const closeTab = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    setTabs(prev => prev.filter(t => t.id !== tabId));
    if (activeTab === tabId) {
      const remainingTabs = tabs.filter(t => t.id !== tabId);
      setActiveTab(remainingTabs[remainingTabs.length - 1]?.id || '');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      <div className="border-b border-gray-200 bg-white px-2 py-1 flex items-center gap-1 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative flex items-center gap-1 px-4 py-2 text-sm transition-colors min-w-max ${
              activeTab === tab.id
                ? 'text-blue-600 font-medium bg-blue-50 border-b-2 border-blue-600 -mb-px'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            {tab.title}
            {tabs.length > 1 && (
              <button
                onClick={(e) => closeTab(tab.id, e)}
                className="ml-1 p-0.5 hover:bg-gray-200 rounded transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </button>
        ))}
        <button className="ml-auto p-1 text-gray-400 hover:text-gray-600 transition-colors">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
        </button>
        <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
        <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </button>
      </div>
      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400 text-sm">数据加载中...</p>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center bg-gray-50">
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <p className="text-gray-400">暂无数据</p>
            </div>
          </div>
        )}
      </div>
      {children}
    </div>
  );
};