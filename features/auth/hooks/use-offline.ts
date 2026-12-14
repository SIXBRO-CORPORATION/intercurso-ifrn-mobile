import { useNetworkState } from 'expo-network';

export function useOffline(): boolean {
    const network = useNetworkState();
    return network.isConnected === false || network.isInternetReachable === false;
}
