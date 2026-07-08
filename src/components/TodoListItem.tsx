import React from 'react';

export interface TodoListItemProps {
  title?: string;
  subject?: string;
  content?: string;
  status?: string;
  statusText?: string;
  application?: string;
  applicationName?: string;
  module?: string;
  moduleName?: string;
  createTime?: string;
  updateTime?: string;
  createUserName?: string;
  isRead?: boolean;
  isUnread?: boolean;
}

function pickText(...values: (string | undefined)[]): string {
  for (const v of values) {
    if (v !== undefined && v !== null && String(v).trim() !== '') {
      return String(v);
    }
  }
  return '';
}

function getStatusBadge(status?: string, statusText?: string): { label: string; color: string } | null {
  const label = statusText || status;
  if (!label) return null;

  const s = String(label).toLowerCase();

  if (s.includes('待') || s.includes('pending') || s.includes('审批')) {
    return { label, color: 'bg-amber-100 text-amber-700 border-amber-200' };
  }
  if (s.includes('处理中') || s.includes('running') || s.includes('进行')) {
    return { label, color: 'bg-blue-100 text-blue-700 border-blue-200' };
  }
  if (s.includes('完成') || s.includes('approved') || s.includes('done') || s.includes('已完成')) {
    return { label, color: 'bg-green-100 text-green-700 border-green-200' };
  }
  if (s.includes('驳回') || s.includes('reject') || s.includes('失败')) {
    return { label, color: 'bg-red-100 text-red-700 border-red-200' };
  }
  if (s.includes('撤回') || s.includes('withdraw')) {
    return { label, color: 'bg-gray-100 text-gray-700 border-gray-200' };
  }
  if (s.includes('已读') || s === '1') {
    return { label: '已读', color: 'bg-gray-100 text-gray-600 border-gray-200' };
  }
  if (s.includes('未读') || s === '0') {
    return { label: '未读', color: 'bg-amber-100 text-amber-700 border-amber-200' };
  }

  return { label, color: 'bg-gray-100 text-gray-700 border-gray-200' };
}

export const TodoListItem: React.FC<TodoListItemProps> = ({
  title,
  subject,
  content,
  status,
  statusText,
  application,
  applicationName,
  module,
  moduleName,
  createTime,
  updateTime,
  createUserName,
  isRead,
  isUnread,
}) => {
  const mainTitle = pickText(title, subject);
  const desc = pickText(content);
  const appLabel = pickText(applicationName, application, moduleName, module);
  const timeLabel = pickText(updateTime, createTime);
  const userLabel = pickText(createUserName);
  const unread = isUnread === true || isRead === false;

  const statusBadge = getStatusBadge(status, statusText);

  return (
    <div className="flex items-start gap-3 py-3 px-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0">
      <span className="mt-2 flex-shrink-0">
        {unread && <span className="inline-block w-2 h-2 bg-red-500 rounded-full" />}
        {!unread && <span className="inline-block w-2 h-2" />}
      </span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span
            className={`text-sm truncate ${
              unread ? 'text-gray-900 font-medium' : 'text-gray-700'
            }`}
          >
            {mainTitle || '无标题'}
          </span>
          <div className="flex items-center gap-2 flex-shrink-0">
            {statusBadge && (
              <span
                className={`text-xs px-2 py-0.5 rounded border ${statusBadge.color}`}
              >
                {statusBadge.label}
              </span>
            )}
            {timeLabel && (
              <span className="text-xs text-gray-400 whitespace-nowrap">{timeLabel}</span>
            )}
          </div>
        </div>

        {desc && (
          <p className="text-xs text-gray-500 mb-2 line-clamp-2">{desc}</p>
        )}

        <div className="flex items-center gap-3 text-xs text-gray-400">
          {appLabel && <span className="whitespace-nowrap">归属：{appLabel}</span>}
          {userLabel && <span className="whitespace-nowrap">发起人：{userLabel}</span>}
        </div>
      </div>
    </div>
  );
};

export default TodoListItem;
