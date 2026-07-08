import React from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';

export interface Tab {
  id: string;
  name: string;
  pageType: string;
  templateId?: string;
}

interface TabBarProps {
  tabs: Tab[];
  activeTabId: string;
  onTabClick: (tabId: string) => void;
  onTabClose: (tabId: string) => void;
  onNewTab: () => void;
}

export const TabBar: React.FC<TabBarProps> = ({
  tabs,
  activeTabId,
  onTabClick,
  onTabClose,
  onNewTab,
}) => {
  const handleClose = (e: React.MouseEvent, tabId: string) => {
    e.stopPropagation();
    onTabClose(tabId);
  };

  return (
    <div className="tab-bar border-b border-gray-200 bg-white flex items-center px-2 flex-shrink-0">
      <div className="flex items-center flex-1 overflow-x-auto">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              onClick={() => onTabClick(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors min-w-max border-b-2 whitespace-nowrap ${
                isActive
                  ? 'text-gray-900 font-medium border-blue-600 bg-gray-50/50'
                  : 'text-gray-600 border-transparent hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <span>{tab.name}</span>
              <button
                onClick={(e) => handleClose(e, tab.id)}
                className="w-4 h-4 rounded-sm flex items-center justify-center text-gray-400 hover:bg-gray-200 hover:text-gray-700 transition-colors flex-shrink-0"
              >
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </button>
          );
        })}
      </div>
      <div className="flex items-center gap-1 px-2 border-l border-gray-200 flex-shrink-0">
        <button
          onClick={onNewTab}
          className="p-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          title="新建标签页"
        >
          <Plus size={16} />
        </button>
        <button
          className="p-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          title="更多"
        >
          <MoreHorizontal size={16} />
        </button>
      </div>
    </div>
  );
};
