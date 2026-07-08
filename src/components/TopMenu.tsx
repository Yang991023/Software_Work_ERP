import React from 'react';
import { LayoutGrid, ShoppingCart, FileText, Building2, CreditCard, Database, Code2, Settings, Bell } from 'lucide-react';
import { NotificationPanel } from './NotificationPanel';
import { MENU_CONFIG } from '../config/menuConfig';

interface TopMenuProps {
  activeModule: string;
  onModuleChange: (moduleId: string) => void;
  onNavigate: (page: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  grid: <LayoutGrid size={16} />,
  'shopping-cart': <ShoppingCart size={16} />,
  'file-text': <FileText size={16} />,
  building: <Building2 size={16} />,
  'credit-card': <CreditCard size={16} />,
  database: <Database size={16} />,
  code: <Code2 size={16} />,
  settings: <Settings size={16} />,
};

export const TopMenu: React.FC<TopMenuProps> = ({ activeModule, onModuleChange, onNavigate }) => {
  return (
    <div className="top-menu bg-white border-b border-gray-200 h-12 flex items-center flex-shrink-0">
      <div className="flex items-center px-4">
        {/* Logo */}
        <div className="flex items-center gap-1.5 mr-8">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18L19.5 8 12 11.82 4.5 8 12 4.18zM4 9.5l7 3.5v7l-7-3.5v-7zm9 10.5v-7l7-3.5v7l-7 3.5z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-800">中国移动新一代ERP系统</span>
        </div>

        {/* 一级菜单 */}
        <div className="flex items-center h-full">
          {MENU_CONFIG.map((module) => (
            <button
              key={module.id}
              onClick={() => onModuleChange(module.id)}
              className={`flex items-center gap-1.5 px-3 h-12 transition-colors text-sm relative ${
                activeModule === module.id
                  ? 'text-blue-600 font-medium'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              {activeModule === module.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t" />
              )}
              {iconMap[module.icon]}
              <span>{module.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1" />

      <div className="flex items-center px-4 space-x-3">
        <span className="text-sm text-gray-500">中国移动通信集团</span>
        <NotificationPanel onNavigate={onNavigate} />
        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
            <span className="text-xs text-white font-medium">庞</span>
          </div>
          <span className="text-sm text-gray-700">庞绪洋</span>
        </div>
      </div>
    </div>
  );
};

export default TopMenu;
