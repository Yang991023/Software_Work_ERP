import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { NetworkStatusToast } from './NetworkStatusToast';
import { NetworkOfflineOverlay } from './NetworkOfflineOverlay';

export function NetworkStatusHandler() {
  const { status } = useNetworkStatus();

  return (
    <>
      {status === 'offline' && <NetworkOfflineOverlay />}
      <NetworkStatusToast status={status} />
    </>
  );
}
