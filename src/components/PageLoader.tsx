import React from 'react';

interface PageLoaderProps {
  isLoading: boolean;
  loadingText?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ isLoading, loadingText = '加载中...' }) => {
  if (!isLoading) return null;

  return (
    <div className="h-full flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-spin border-b-blue-400" style={{ animationDuration: '1.5s' }}></div>
        </div>
        <div className="text-lg font-medium text-gray-600 tracking-wide">
          {loadingText}
        </div>
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
