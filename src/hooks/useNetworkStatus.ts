import { useState, useEffect, useCallback } from 'react';

export type NetworkStatus = 'online' | 'offline' | 'slow';

export interface NetworkStatusInfo {
  status: NetworkStatus;
  effectiveType: string;
  rtt: number;
  downlink: number;
}

interface NavigatorConnection {
  effectiveType: string;
  rtt: number;
  downlink: number;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
}

declare global {
  interface Navigator {
    connection?: NavigatorConnection;
  }
}

const SLOW_RTT_THRESHOLD = 800;
const SLOW_DOWNLINK_THRESHOLD = 1;

export function useNetworkStatus() {
  const [statusInfo, setStatusInfo] = useState<NetworkStatusInfo>({
    status: 'online',
    effectiveType: '4g',
    rtt: 0,
    downlink: 10,
  });

  const checkConnectionSpeed = useCallback(() => {
    if ('connection' in navigator && navigator.connection) {
      const connection = navigator.connection;
      const { effectiveType, rtt, downlink } = connection;

      let newStatus: NetworkStatus = 'online';
      if (!navigator.onLine) {
        newStatus = 'offline';
      } else if (rtt > SLOW_RTT_THRESHOLD || downlink < SLOW_DOWNLINK_THRESHOLD) {
        newStatus = 'slow';
      }

      setStatusInfo({
        status: newStatus,
        effectiveType,
        rtt,
        downlink,
      });
    } else {
      setStatusInfo(prev => ({
        ...prev,
        status: navigator.onLine ? 'online' : 'offline',
      }));
    }
  }, []);

  useEffect(() => {
    checkConnectionSpeed();

    const onlineHandler = () => {
      checkConnectionSpeed();
    };

    const offlineHandler = () => {
      setStatusInfo(prev => ({
        ...prev,
        status: 'offline',
      }));
    };

    window.addEventListener('online', onlineHandler);
    window.addEventListener('offline', offlineHandler);

    if ('connection' in navigator && navigator.connection) {
      navigator.connection.addEventListener('change', checkConnectionSpeed);
    }

    return () => {
      window.removeEventListener('online', onlineHandler);
      window.removeEventListener('offline', offlineHandler);
      if ('connection' in navigator && navigator.connection) {
        navigator.connection.removeEventListener('change', checkConnectionSpeed);
      }
    };
  }, [checkConnectionSpeed]);

  return statusInfo;
}
