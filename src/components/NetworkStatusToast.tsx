import { useEffect, useState } from 'react';
import { AlertTriangle, Wifi, X } from 'lucide-react';
import { NetworkStatus } from '../hooks/useNetworkStatus';

interface NetworkStatusToastProps {
  status: NetworkStatus;
}

const statusConfig = {
  slow: {
    icon: AlertTriangle,
    title: '网络较差',
    message: '当前网络状态较差，页面加载可能延迟、功能操作可能失效，请稍后重试',
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-500',
    borderColor: 'border-yellow-200',
    duration: 5000,
  },
  online: {
    icon: Wifi,
    title: '网络恢复',
    message: '网络已恢复正常',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-500',
    borderColor: 'border-green-200',
    duration: 3000,
  },
};

export function NetworkStatusToast({ status }: NetworkStatusToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [prevStatus, setPrevStatus] = useState<NetworkStatus>(status);

  const config = statusConfig[status];
  if (!config) return null;

  const IconComponent = config.icon;

  useEffect(() => {
    if (status === 'slow') {
      setIsVisible(true);
      setIsClosing(false);
    } else if (status === 'online' && prevStatus !== 'online') {
      setIsVisible(true);
      setIsClosing(false);
    }

    setPrevStatus(status);
  }, [status, prevStatus]);

  useEffect(() => {
    if (isVisible && config.duration > 0) {
      const timer = setTimeout(() => {
        setIsClosing(true);
        setTimeout(() => setIsVisible(false), 300);
      }, config.duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, config.duration]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => setIsVisible(false), 300);
  };

  if (!isVisible) return null;

  return (
    <div
      className={`
        fixed top-14 right-4 z-50 w-96 bg-white rounded-lg shadow-lg
        ${config.borderColor} border
        transition-all duration-300 ease-in-out
        ${isClosing ? 'opacity-0 translate-x-[10px]' : 'opacity-100 translate-x-0'}
      `}
    >
      <div className="flex items-start gap-3 p-4">
        <div className={`w-10 h-10 rounded-full ${config.iconBg} flex items-center justify-center flex-shrink-0`}>
          <IconComponent className={`w-5 h-5 ${config.iconColor}`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg font-semibold text-gray-800">{config.title}</span>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            {config.message}
          </p>
        </div>

        <button
          onClick={handleClose}
          className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors flex-shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
