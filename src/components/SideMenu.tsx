import React, { useState, useEffect, useMemo } from 'react';
import { Home, Search, Settings, ChevronRight } from 'lucide-react';
import { MenuItem, PageType, getModuleById } from '../config/menuConfig';

interface SideMenuProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  activeModule: string;
}

// 递归菜单项组件
interface MenuNodeProps {
  item: MenuItem;
  level: number;
  expandedIds: Set<string>;
  toggleExpand: (id: string) => void;
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

const MenuNode: React.FC<MenuNodeProps> = ({ item, level, expandedIds, toggleExpand, currentPage, onNavigate }) => {
  const hasChildren = item.children && item.children.length > 0;
  const isExpanded = expandedIds.has(item.id);
  const isActive = item.page && item.page === currentPage;

  // 递归检查子项是否有激活的页面
  const hasActiveChild = useMemo(() => {
    if (!item.children) return false;
    const check = (items: MenuItem[]): boolean => {
      for (const i of items) {
        if (i.page === currentPage) return true;
        if (i.children && check(i.children)) return true;
      }
      return false;
    };
    return check(item.children);
  }, [item.children, currentPage]);

  return (
    <div className="menu-node">
      {/* 菜单按钮 */}
      <div
        onClick={() => {
          if (hasChildren) {
            toggleExpand(item.id);
          } else if (item.page) {
            onNavigate(item.page);
          }
        }}
        className={`
          flex items-center justify-between py-1.5 px-2 text-sm cursor-pointer transition-colors rounded
          ${isActive
            ? 'text-blue-600 font-medium bg-blue-50'
            : hasActiveChild
            ? 'text-blue-600 bg-blue-50/50'
            : 'text-gray-700 hover:bg-gray-100'}
        `}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
      >
        <div className="flex items-center gap-2">
          {item.icon}
          <span>{item.name}</span>
        </div>
        {hasChildren && (
          <ChevronRight
            size={12}
            className={`text-gray-400 transition-transform flex-shrink-0 ${
              isExpanded ? 'rotate-90' : ''
            }`}
          />
        )}
      </div>

      {/* 子菜单 */}
      {hasChildren && isExpanded && (
        <div className="ml-2 border-l border-gray-200">
          {item.children!.map((child) => (
            <MenuNode
              key={child.id}
              item={child}
              level={level + 1}
              expandedIds={expandedIds}
              toggleExpand={toggleExpand}
              currentPage={currentPage}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// 根据搜索词过滤菜单
const filterMenu = (items: MenuItem[], keyword: string): MenuItem[] => {
  if (!keyword.trim()) return items;
  const result: MenuItem[] = [];
  for (const item of items) {
    if (item.name.includes(keyword)) {
      result.push(item);
      continue;
    }
    if (item.children) {
      const filteredChildren = filterMenu(item.children, keyword);
      if (filteredChildren.length > 0) {
        result.push({ ...item, children: filteredChildren });
      }
    }
  }
  return result;
};

export const SideMenu: React.FC<SideMenuProps> = ({ currentPage, onNavigate, activeModule }) => {
  const currentModule = getModuleById(activeModule);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  const [searchValue, setSearchValue] = useState('');

  // 切换展开状态
  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // 当切换模块时，默认展开第一个二级菜单
  useEffect(() => {
    const firstGroup = currentModule?.children?.[0];
    if (firstGroup) {
      setExpandedIds(new Set([firstGroup.id]));
    }
  }, [activeModule, currentModule]);

  const filteredChildren = filterMenu(currentModule?.children ?? [], searchValue);

  return (
    <div className="side-menu bg-white border-r border-gray-200 w-60 h-full flex flex-col">
      {/* 模块标题 */}
      <div className="px-3 py-2.5 border-b border-gray-100 bg-white">
        <div className="text-xs text-gray-500 font-medium">{currentModule?.name || ''}</div>
      </div>

      {/* 搜索框 */}
      <div className="p-3 border-b border-gray-100">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="搜索菜单..."
            className="w-full pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent bg-gray-50"
          />
        </div>
      </div>

      {/* 首页按钮：仅工作台模块显示 */}
      {activeModule === 'workbench' && (
        <div className="px-2 py-2 border-b border-gray-100">
          <button
            onClick={() => onNavigate('home')}
            className={`w-full flex items-center gap-2 px-2 py-1.5 text-sm transition-colors rounded ${
              currentPage === 'home'
                ? 'text-blue-600 font-medium bg-blue-50'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
            }`}
          >
            <Home size={14} />
            <span>首页</span>
          </button>
        </div>
      )}

      {/* 多级菜单 */}
      <div className="flex-1 overflow-y-auto py-1.5">
        {filteredChildren.map((item) => (
          <MenuNode
            key={item.id}
            item={item}
            level={0}
            expandedIds={expandedIds}
            toggleExpand={toggleExpand}
            currentPage={currentPage}
            onNavigate={onNavigate}
          />
        ))}
      </div>

      {/* 底部版本信息 */}
      <div className="p-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
        <button className="text-gray-400 hover:text-gray-600 transition-colors p-1">
          <Settings size={16} />
        </button>
        <div className="text-xs text-gray-400">v1.0.0</div>
      </div>
    </div>
  );
};

export default SideMenu;
