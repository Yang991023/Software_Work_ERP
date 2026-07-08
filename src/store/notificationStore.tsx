import React, { createContext, useContext, useState, useMemo } from 'react';

export type ItemCategory = 'todo' | 'application' | 'notification';

export interface SharedItem {
  id: string;
  title: string;
  content: string;
  application: string;
  status: string;
  statusText: string;
  time: string;
  isRead: boolean;
  isAiTriggered: boolean;
  category: ItemCategory;
}

interface NotificationContextValue {
  todoItems: SharedItem[];
  applicationItems: SharedItem[];
  notificationItems: SharedItem[];
  markAsRead: (category: ItemCategory, id: string) => void;
  markAllAsRead: (category?: ItemCategory) => void;
  getUnreadCount: (category?: ItemCategory) => number;
  openItem: (category: ItemCategory, id: string) => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

const seedTodo: SharedItem[] = [
  { id: 't1', title: '待审批：部门月度采购申请', content: '申请人：张三，金额：¥12,500', application: '采购', status: 'pending', statusText: '待审批', time: '2 分钟前', isRead: false, isAiTriggered: false, category: 'todo' },
  { id: 't2', title: '待处理：固定资产入库单', content: '发起人：李四，资产编号：ZC-2026-0031', application: '资产', status: 'pending', statusText: '待处理', time: '8 分钟前', isRead: false, isAiTriggered: true, category: 'todo' },
  { id: 't3', title: '待审批：费用报销申请', content: '申请人：王五，金额：¥880，事由：出差', application: '应付', status: 'pending', statusText: '待审批', time: '15 分钟前', isRead: true, isAiTriggered: false, category: 'todo' },
  { id: 't4', title: '待审批：供应商付款申请', content: '供应商：XX科技有限公司，金额：¥56,000', application: '应付', status: 'processing', statusText: '处理中', time: '1 小时前', isRead: false, isAiTriggered: true, category: 'todo' },
  { id: 't5', title: '待处理：项目预算调整', content: '项目：A-2026-01，调整金额：+¥15,000', application: '工程', status: 'pending', statusText: '待处理', time: '2 小时前', isRead: false, isAiTriggered: false, category: 'todo' },
  { id: 't6', title: '待审批：差旅申请', content: '行程：北京→上海，金额：¥3,200', application: '总账', status: 'pending', statusText: '待审批', time: '昨天 18:30', isRead: true, isAiTriggered: false, category: 'todo' },
  { id: 't7', title: '待审批：合同审批单', content: '合同编号：HT-2026-0188，金额：¥156,000', application: '结算', status: 'approved', statusText: '已审批', time: '昨天 14:20', isRead: true, isAiTriggered: true, category: 'todo' },
  { id: 't8', title: '待处理：应付账款核销', content: '核销单号：HX-0712，金额：¥23,500', application: '应付', status: 'pending', statusText: '待处理', time: '昨天 10:05', isRead: false, isAiTriggered: false, category: 'todo' },
  { id: 't9', title: '待审批：低值易耗品领用', content: '申请人：赵六，类别：办公用品', application: '资产', status: 'pending', statusText: '待审批', time: '前天 16:20', isRead: true, isAiTriggered: false, category: 'todo' },
  { id: 't10', title: '待处理：客户档案更新', content: '客户名称：中国移动通信集团', application: '基础数据', status: 'pending', statusText: '待处理', time: '前天 09:00', isRead: false, isAiTriggered: true, category: 'todo' },
];

const seedApplication: SharedItem[] = [
  { id: 'a1', title: '办公用品采购申请', content: '金额：¥2,800，状态：待审批', application: '采购', status: 'pending', statusText: '待审批', time: '5 分钟前', isRead: false, isAiTriggered: false, category: 'application' },
  { id: 'a2', title: '差旅费报销申请', content: '金额：¥3,450，状态：审批中', application: '应付', status: 'processing', statusText: '审批中', time: '30 分钟前', isRead: false, isAiTriggered: true, category: 'application' },
  { id: 'a3', title: '项目立项申请', content: '项目名称：ERP系统升级，状态：待审批', application: '工程', status: 'pending', statusText: '待审批', time: '2 小时前', isRead: false, isAiTriggered: false, category: 'application' },
  { id: 'a4', title: '固定资产购置', content: '资产名称：打印机，状态：已完成', application: '资产', status: 'completed', statusText: '已完成', time: '昨天 20:15', isRead: true, isAiTriggered: false, category: 'application' },
  { id: 'a5', title: '付款申请单', content: '金额：¥56,000，状态：审批中', application: '应付', status: 'processing', statusText: '审批中', time: '昨天 16:00', isRead: false, isAiTriggered: true, category: 'application' },
  { id: 'a6', title: '会议室预约申请', content: '时间：2026-07-08 14:00，状态：已完成', application: '基础底座', status: 'completed', statusText: '已完成', time: '昨天 10:30', isRead: true, isAiTriggered: false, category: 'application' },
  { id: 'a7', title: '加班申请', content: '日期：2026-07-07，时长：3小时，状态：待审批', application: '基础底座', status: 'pending', statusText: '待审批', time: '2026-07-06 18:20', isRead: false, isAiTriggered: false, category: 'application' },
  { id: 'a8', title: '请假申请', content: '类型：年假，时长：2天，状态：已完成', application: '基础底座', status: 'completed', statusText: '已完成', time: '2026-07-05 09:00', isRead: true, isAiTriggered: false, category: 'application' },
  { id: 'a9', title: '合同审批申请', content: '合同编号：HT-2026-0189，金额：¥88,000', application: '结算', status: 'rejected', statusText: '已驳回', time: '2026-07-04 15:00', isRead: true, isAiTriggered: true, category: 'application' },
  { id: 'a10', title: '预算调整申请', content: '部门：研发中心，调整金额：-¥12,000', application: '成本', status: 'pending', statusText: '待审批', time: '2026-07-03 14:30', isRead: false, isAiTriggered: false, category: 'application' },
];

const seedNotification: SharedItem[] = [
  { id: 'n1', title: '系统升级通知', content: '系统将于7月8日凌晨进行升级，期间服务暂停', application: '基础底座', status: 'unread', statusText: '未读', time: '1 分钟前', isRead: false, isAiTriggered: false, category: 'notification' },
  { id: 'n2', title: 'AI智能提醒：本月还有3张应付发票未处理', content: '根据您的历史行为分析，建议尽快处理以免影响结账', application: '应付', status: 'unread', statusText: '未读', time: '10 分钟前', isRead: false, isAiTriggered: true, category: 'notification' },
  { id: 'n3', title: '审批完成：您提交的采购申请已通过', content: '审批人：李总，审批时间：2026-07-06 14:30', application: '采购', status: 'read', statusText: '已读', time: '1 小时前', isRead: false, isAiTriggered: false, category: 'notification' },
  { id: 'n4', title: 'AI监控：供应商付款风险识别', content: '识别到3家供应商存在逾期风险，建议关注', application: '应付', status: 'unread', statusText: '未读', time: '2 小时前', isRead: false, isAiTriggered: true, category: 'notification' },
  { id: 'n5', title: '账户安全提醒', content: '检测到您的账户在新设备登录，如非本人请立即修改密码', application: '基础底座', status: 'read', statusText: '已读', time: '昨天 22:40', isRead: true, isAiTriggered: false, category: 'notification' },
  { id: 'n6', title: '应收款项超期提醒', content: '有5笔应收账款已超过账期30天以上', application: '应收', status: 'unread', statusText: '未读', time: '昨天 18:30', isRead: false, isAiTriggered: false, category: 'notification' },
  { id: 'n7', title: 'AI建议：发现成本节约机会', content: '基于当前业务数据，发现潜在成本节约空间约 ¥45,000', application: '成本', status: 'unread', statusText: '未读', time: '昨天 14:20', isRead: false, isAiTriggered: true, category: 'notification' },
  { id: 'n8', title: 'ERP系统使用培训通知', content: '新员工培训课程已上线，请登录学习平台查看', application: '基础底座', status: 'read', statusText: '已读', time: '昨天 10:05', isRead: true, isAiTriggered: false, category: 'notification' },
  { id: 'n9', title: '报销审批已完成', content: '报销单号：BX-2026-0566，金额：¥2,350', application: '应付', status: 'read', statusText: '已读', time: '前天 16:20', isRead: true, isAiTriggered: false, category: 'notification' },
  { id: 'n10', title: 'AI检测：异常报销单据提醒', content: '系统检测到金额异常波动的单据，请核查', application: '应付', status: 'unread', statusText: '未读', time: '前天 09:00', isRead: false, isAiTriggered: true, category: 'notification' },
  { id: 'n11', title: '新功能上线：AI智能助手', content: '支持语音交互、智能查询、智能报表生成', application: '开发中心', status: 'read', statusText: '已读', time: '2026-07-05 15:00', isRead: true, isAiTriggered: false, category: 'notification' },
  { id: 'n12', title: '合同到期提醒', content: '合同编号：HT-2025-0888 将在30天后到期', application: '结算', status: 'unread', statusText: '未读', time: '2026-07-05 10:00', isRead: false, isAiTriggered: false, category: 'notification' },
];

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todoItems, setTodoItems] = useState<SharedItem[]>(seedTodo);
  const [applicationItems, setApplicationItems] = useState<SharedItem[]>(seedApplication);
  const [notificationItems, setNotificationItems] = useState<SharedItem[]>(seedNotification);

  const markAsRead = React.useCallback((category: ItemCategory, id: string) => {
    const updater = (items: SharedItem[]) =>
      items.map((item) => (item.id === id ? { ...item, isRead: true, statusText: item.statusText === '未读' ? '已读' : item.statusText } : item));

    if (category === 'todo') setTodoItems(updater);
    else if (category === 'application') setApplicationItems(updater);
    else setNotificationItems(updater);
  }, []);

  const markAllAsRead = React.useCallback((category?: ItemCategory) => {
    const updater = (items: SharedItem[]) =>
      items.map((item) => ({ ...item, isRead: true, statusText: item.statusText === '未读' ? '已读' : item.statusText }));

    if (!category || category === 'todo') setTodoItems(updater);
    if (!category || category === 'application') setApplicationItems(updater);
    if (!category || category === 'notification') setNotificationItems(updater);
  }, []);

  const getUnreadCount = React.useCallback(
    (category?: ItemCategory) => {
      let items: SharedItem[] = [];
      if (!category) items = [...todoItems, ...applicationItems, ...notificationItems];
      else if (category === 'todo') items = todoItems;
      else if (category === 'application') items = applicationItems;
      else items = notificationItems;
      return items.filter((i) => !i.isRead).length;
    },
    [todoItems, applicationItems, notificationItems],
  );

  const openItem = React.useCallback((category: ItemCategory, id: string) => {
    markAsRead(category, id);
  }, [markAsRead]);

  const value = useMemo<NotificationContextValue>(
    () => ({
      todoItems,
      applicationItems,
      notificationItems,
      markAsRead,
      markAllAsRead,
      getUnreadCount,
      openItem,
    }),
    [todoItems, applicationItems, notificationItems, markAsRead, markAllAsRead, getUnreadCount, openItem],
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};

export const useNotification = (): NotificationContextValue => {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return ctx;
};

export default NotificationContext;
