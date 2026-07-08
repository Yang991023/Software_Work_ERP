import { post, PageResult, PageParams } from '../utils/request';

/**
 * 待办/审批项 - 业务实体
 */
export interface TodoItem {
  id: string;
  title?: string;
  content?: string;
  subject?: string;
  status?: string;
  statusText?: string;
  application?: string;
  applicationName?: string;
  module?: string;
  moduleName?: string;
  createTime?: string;
  updateTime?: string;
  createUser?: string;
  createUserName?: string;
  currentApprover?: string;
  isRead?: boolean;
  businessKey?: string;
  businessType?: string;
  processInstanceId?: string;
  formCode?: string;
  url?: string;
  priority?: number | string;
  [key: string]: any;
}

/**
 * 通知项
 */
export interface NotificationItem {
  id: string;
  title?: string;
  content?: string;
  subject?: string;
  type?: string | number;
  typeText?: string;
  application?: string;
  applicationName?: string;
  module?: string;
  moduleName?: string;
  status?: string | number;
  isRead?: boolean;
  createTime?: string;
  createUser?: string;
  createUserName?: string;
  sender?: string;
  senderName?: string;
  businessKey?: string;
  businessType?: string;
  formCode?: string;
  url?: string;
  priority?: number | string;
  [key: string]: any;
}

export interface TodoQueryParams extends PageParams {
  title?: string;
  subject?: string;
  status?: string;
  application?: string;
  applicationName?: string;
  module?: string;
  orderBy?: string;
  orderType?: 'asc' | 'desc';
}

export interface NotificationQueryParams extends PageParams {
  title?: string;
  subject?: string;
  status?: string | number;
  application?: string;
  applicationName?: string;
  type?: string | number;
  classification?: string | number;
  isRead?: boolean;
  orderBy?: string;
  orderType?: 'asc' | 'desc';
}

/**
 * 我的申请 - 列表
 * POST /gtw/xcerp-base-sys/api/v1/systodo/queryMyApplications
 */
export function queryMyApplications(params: TodoQueryParams = {}): Promise<PageResult<TodoItem>> {
  return post<PageResult<TodoItem>>(
    '/gtw/xcerp-base-sys/api/v1/systodo/queryMyApplications',
    {
      pageNum: 1,
      pageSize: 10,
      ...params,
    },
  );
}

/**
 * 我的审批 - 列表
 * POST /gtw/xcerp-base-sys/api/v1/systodo/queryByUser
 */
export function queryTodoByUser(params: TodoQueryParams = {}): Promise<PageResult<TodoItem>> {
  return post<PageResult<TodoItem>>(
    '/gtw/xcerp-base-sys/api/v1/systodo/queryByUser',
    {
      pageNum: 1,
      pageSize: 10,
      ...params,
    },
  );
}

/**
 * 我的通知 - 列表
 * POST /gtw/xcerp-base-sys/api/v1/sysnotification/queryByUser
 */
export function queryNotificationByUser(
  params: NotificationQueryParams = {},
): Promise<PageResult<NotificationItem>> {
  return post<PageResult<NotificationItem>>(
    '/gtw/xcerp-base-sys/api/v1/sysnotification/queryByUser',
    {
      pageNum: 1,
      pageSize: 10,
      ...params,
    },
  );
}
