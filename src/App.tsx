import { useState, useCallback } from 'react'
import { SideMenu } from './components/SideMenu'
import { TopMenu } from './components/TopMenu'
import { TabBar, Tab } from './components/TabBar'
import { TemplateList } from './pages/TemplateList'
import { TemplateDesign } from './pages/TemplateDesign'
import { TemplateConfig } from './pages/TemplateConfig'
import { IncompatibleRoleSettings } from './pages/IncompatibleRoleSettings'
import { UserManagement } from './pages/UserManagement'
import { Home } from './pages/Home'
import { MyTodo } from './pages/MyTodo'
import { MyNotice } from './pages/MyNotice'
import { ProcessManagement } from './pages/ProcessManagement'
import { getPageName, PAGE_CONFIG } from './pages/pageConfig'
import { NotificationProvider } from './store/notificationStore'
import './App.css'

export type PageType = string;

interface PageNavOptions {
  templateId?: string;
  tabName?: string;
}

function App() {
  const [activeModule, setActiveModule] = useState('workbench')

  const [tabs, setTabs] = useState<Tab[]>([
    { id: 'home', name: '首页', pageType: 'home' }
  ]);
  const [activeTabId, setActiveTabId] = useState<string>('home');
  const [templateContext, setTemplateContext] = useState<Record<string, string>>({});

  const openTab = useCallback((pageType: PageType, options?: PageNavOptions) => {
    const { templateId, tabName } = options || {};

    let tabId = pageType;
    if (templateId) {
      tabId = `${pageType}-${templateId}`;
    }

    setTabs(prevTabs => {
      const existingTab = prevTabs.find(t => t.id === tabId);
      if (existingTab) {
        return prevTabs;
      }
      const name = tabName || getPageName(pageType);
      return [...prevTabs, { id: tabId, name, pageType, templateId }];
    });

    setActiveTabId(tabId);

    if (templateId) {
      setTemplateContext(prev => ({ ...prev, [tabId]: templateId }));
    }
  }, []);

  const closeTab = useCallback((tabId: string) => {
    setTabs(prevTabs => {
      const index = prevTabs.findIndex(t => t.id === tabId);
      if (index === -1) return prevTabs;

      const newTabs = prevTabs.filter(t => t.id !== tabId);

      if (tabId === activeTabId && newTabs.length > 0) {
        const newActiveIndex = Math.min(index, newTabs.length - 1);
        setActiveTabId(newTabs[newActiveIndex].id);
      } else if (newTabs.length === 0) {
        const homeTab: Tab = { id: 'home', name: '首页', pageType: 'home' };
        setActiveTabId('home');
        return [homeTab];
      }

      return newTabs;
    });

    if (templateContext[tabId]) {
      setTemplateContext(prev => {
        const next = { ...prev };
        delete next[tabId];
        return next;
      });
    }
  }, [activeTabId, templateContext]);

  const switchTab = useCallback((tabId: string) => {
    setActiveTabId(tabId);
  }, []);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];
  const activePageType = activeTab?.pageType as PageType;
  const activeTemplateId = templateContext[activeTabId];

  const handleMenuNavigate = useCallback((pageType: PageType) => {
    openTab(pageType);
  }, [openTab]);

  const renderPage = () => {
    // 首先检查页面是否已在 PAGE_CONFIG 中注册
    if (!PAGE_CONFIG[activePageType]) {
      return (
        <div className="flex-1 flex items-center justify-center bg-gray-50">
          <div className="text-center p-10">
            <div className="text-5xl text-gray-300 font-bold mb-4">404</div>
            <div className="text-lg text-gray-600 mb-2">页面配置错误</div>
            <div className="text-sm text-gray-400">未找到页面：{activePageType}</div>
          </div>
        </div>
      );
    }

    switch (activePageType) {
      case 'home':
        return <Home onNavigate={(page: string) => openTab(page as PageType)} />;
      case 'myTodo':
        return <MyTodo />;
      case 'myNotice':
        return <MyNotice />;
      case 'list':
        return <TemplateList onNavigate={(page: PageType) => openTab(page)} />;
      case 'design':
        return (
          <TemplateDesign
            templateId={activeTemplateId}
            onBack={() => openTab('list')}
            onNavigate={(page: PageType) => openTab(page)}
          />
        );
      case 'config':
        return <TemplateConfig onNavigate={(page: PageType) => openTab(page)} />;
      case 'incompatible':
        return <IncompatibleRoleSettings />;
      case 'user':
        return <UserManagement />;
      case 'processManagement':
        return <ProcessManagement />;
      default:
        return <Home onNavigate={(page: string) => openTab(page as PageType)} />;
    }
  };

  return (
    <NotificationProvider>
      <div className="app flex flex-col bg-gray-50 h-screen overflow-hidden">
        <TopMenu activeModule={activeModule} onModuleChange={setActiveModule} onNavigate={(page) => openTab(page as PageType)} />
        <TabBar
          tabs={tabs}
          activeTabId={activeTabId}
          onTabClick={switchTab}
          onTabClose={closeTab}
          onNewTab={() => openTab('home')}
        />
        <div className="flex flex-1 overflow-hidden">
          <SideMenu currentPage={activePageType} onNavigate={handleMenuNavigate} activeModule={activeModule} />
          <main className="flex-1 overflow-hidden relative flex flex-col">
            {renderPage()}
          </main>
        </div>
      </div>
    </NotificationProvider>
  )
}

export default App
