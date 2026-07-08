import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationProps {
  total: number;
  pageNum: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
}

export const Pagination: React.FC<PaginationProps> = ({
  total,
  pageNum,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 50, 100],
}) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, pageNum), totalPages);

  const go = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    if (next !== safePage) onPageChange(next);
  };

  const buildPageList = (): (number | string)[] => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }
    pages.push(1);
    const left = Math.max(2, safePage - 1);
    const right = Math.min(totalPages - 1, safePage + 1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push('...');
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className="flex items-center justify-between flex-wrap gap-2 py-3 px-4 bg-gray-50 border-t border-gray-100">
      <div className="text-xs text-gray-500">共 {total} 条</div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => go(1)}
          disabled={safePage <= 1}
          className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-white rounded border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          title="首页"
        >
          <ChevronsLeft size={14} />
        </button>
        <button
          onClick={() => go(safePage - 1)}
          disabled={safePage <= 1}
          className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-white rounded border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          title="上一页"
        >
          <ChevronLeft size={14} />
        </button>

        <div className="flex items-center gap-1 mx-1">
          {buildPageList().map((p, idx) =>
            typeof p === 'number' ? (
              <button
                key={idx}
                onClick={() => go(p)}
                className={`min-w-[28px] h-7 px-2 text-xs rounded border transition-colors ${
                  p === safePage
                    ? 'bg-blue-600 text-white border-blue-600 font-medium'
                    : 'bg-white text-gray-600 border-gray-200 hover:text-gray-900 hover:border-gray-400'
                }`}
              >
                {p}
              </button>
            ) : (
              <span key={idx} className="px-1 text-gray-400 text-xs">
                {p}
              </span>
            ),
          )}
        </div>

        <button
          onClick={() => go(safePage + 1)}
          disabled={safePage >= totalPages}
          className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-white rounded border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          title="下一页"
        >
          <ChevronRight size={14} />
        </button>
        <button
          onClick={() => go(totalPages)}
          disabled={safePage >= totalPages}
          className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-white rounded border border-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          title="末页"
        >
          <ChevronsRight size={14} />
        </button>

        {onPageSizeChange && (
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-7 ml-2 text-xs bg-white border border-gray-200 rounded px-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {pageSizeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt} 条/页
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};

export default Pagination;
