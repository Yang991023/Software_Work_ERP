export interface PageConfig {
  name: string;
  pageType: string;
}

export const PAGE_CONFIG: Record<string, PageConfig> = {
  home: { name: '首页', pageType: 'home' },
  myTodo: { name: '我的待办', pageType: 'myTodo' },
  myNotice: { name: '我的通知', pageType: 'myNotice' },
  list: { name: '模板列表', pageType: 'list' },
  design: { name: '模板设计', pageType: 'design' },
  config: { name: '模板配置', pageType: 'config' },
  incompatible: { name: '角色互斥设置', pageType: 'incompatible' },
  user: { name: '用户管理', pageType: 'user' },
  processManagement: { name: '流程管理', pageType: 'processManagement' },
};

export const getPageName = (pageType: string): string => {
  return PAGE_CONFIG[pageType]?.name || pageType;
};
