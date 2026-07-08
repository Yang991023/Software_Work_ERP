import { WifiOff, Settings } from 'lucide-react';

export function NetworkOfflineOverlay() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 border border-red-200">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mb-6">
            <WifiOff className="w-10 h-10 text-red-500" />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            当前网络已断开
          </h2>

          <p className="text-gray-500 mb-6">
            请检查网络连接，确保设备已连接到可用的网络
          </p>

          <div className="w-full bg-red-50 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <Settings className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
              <div className="text-left">
                <h3 className="font-medium text-red-800 mb-2">请检查网络连接</h3>
                <ul className="text-sm text-red-600 space-y-1.5">
                  <li>• 确保 Wi-Fi 或移动数据已开启</li>
                  <li>• 检查路由器或调制解调器是否正常工作</li>
                  <li>• 尝试切换到其他网络</li>
                  <li>• 重启网络设备后重试</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white font-medium rounded-lg shadow-lg shadow-red-200">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            正在尝试连接...
          </div>

          <p className="text-xs text-gray-400 mt-4">
            网络恢复后将自动刷新
          </p>
        </div>
      </div>
    </div>
  );
}
