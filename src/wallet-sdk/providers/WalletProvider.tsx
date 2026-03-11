/*
 * @Author: 赵泽文
 * @Date: 2026-03-11 11:36:05
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 21:37:45
 * @Description: file content
 */
import { useState, useMemo, useEffect } from "react";
import type { WalletContextValue, WalletProviderProps, WalletState, Wallet } from "../types";
import { BrowserProvider } from 'ethers';
import { WalletContext } from "./useWallet";
import { getStorageItem, setStorageItem } from "../utils";
import WalletModal from "../components/WalletModal";

export const WalletProvider = ({ children, chains, wallets, autoConnect = true }: WalletProviderProps) => {
  const [state, setState] = useState<WalletState>({
    address: null,
    chainId: null,
    isConnecting: false,
    isConnected: false,
    ensName: null,
    error: null,
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const walletsMap = useMemo(() => {
    return wallets.reduce((acc, wallet) => {
      acc[wallet.id] = wallet;
      return acc;
    }, {} as Record<string, Wallet>);
  }, [wallets]);

  // 连接钱包
  const connect = async (walletId: string) => {
    try {
      const wallet = walletsMap[walletId];
      if (!wallet) {
        throw new Error(`Wallet with id "${walletId}" not found`);
      }

      setState(prev => ({ ...prev, isConnecting: true, error: null }));

      const { address, chainId } = await wallet.connector();

      setState({
        address,
        chainId,
        isConnecting: false,
        isConnected: true,
        ensName: null,
        error: null
      });

      setStorageItem('lastConnectedWallet', walletId, 24);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Connection error:', error);
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: error as Error,
      }));
    }
  }

  // 断开钱包
  const disconnect = async () => {
    try {
      setState({
        address: null,
        chainId: null,
        isConnecting: false,
        isConnected: false,
        ensName: null,
        error: null,
      });

      localStorage.removeItem('lastConnectedWallet');
    } catch (error) {
      setState(prev => ({
        ...prev,
        isConnecting: false,
        error: error as Error,
      }));
      throw new Error('Disconnection error:', error as Error);
    }
  }

  // 切换链
  const switchChain = async (chainId: number) => {
    try {
      const targetChain = chains.find(chain => chain.id === chainId);
      if (!targetChain) {
        throw new Error(`Chain with id "${chainId}" not supported`);
      }

      if (window.ethereum) {
        try {
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: `0x${chainId.toString(16)}` }]
          });
        } catch (switchError: any) {
          if (switchError.code === 4902) {
            await window.ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [{ 
                chainId: `0x${chainId.toString(16)}`,
                chainName: targetChain.name,
                rpcUrls: [targetChain.rpcUrl],
                nativeCurrency: targetChain.currency,
                blockExplorerUrls: targetChain.blockExplorer ? [targetChain.blockExplorer.url] : undefined,
              }]
            });
          } else {
            throw switchError;
          }
        }

        setState(prev => ({ ...prev, chainId, error: null }));
      } else {
        throw new Error('No Ethereum provider found');
      }
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error as Error,
      }));
      throw new Error('Switch chain error:', error as Error);
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    // 如果autoConnect为true，则自动连接钱包
    if (autoConnect) {
      const lastConnectedWallet = getStorageItem<string>('lastConnectedWallet');
      if (lastConnectedWallet && walletsMap[lastConnectedWallet]) {
        connect(lastConnectedWallet);
      }
    }
  }, [autoConnect, walletsMap]);

  // 设置事件监听
  useEffect(() => {
    // 连接钱包状态
    const handleDisconnect = () => {
      setState({
        address: null,
        chainId: null,
        isConnecting: false,
        isConnected: false,
        ensName: null,
        error: null,
      });
      localStorage.removeItem('lastConnectedWallet');
    };

    // 账户切换
    const handleAccountsChanged = (event: CustomEvent<{ accounts: string[] }>) => {
      const [newAddress] = event.detail.accounts;
      setState(prev => ({
        ...prev,
        address: newAddress || null,
        isConnected: !!newAddress,
      }));
    };

    // 链切换
    const handleChainChanged = (event: CustomEvent<{ chainId: number }>) => {
      setState(prev => ({
        ...prev,
        chainId: event.detail.chainId,
      }));
    };

    window.addEventListener('wallet_disconnected', handleDisconnect);
    window.addEventListener('wallet_accountsChanged', handleAccountsChanged as EventListener);
    window.addEventListener('wallet_chainChanged', handleChainChanged as EventListener);

    return () => {
      window.removeEventListener('wallet_disconnected', handleDisconnect);
      window.removeEventListener('wallet_accountsChanged', handleAccountsChanged as EventListener);
      window.removeEventListener('wallet_chainChanged', handleChainChanged as EventListener);
    };
  }, []);


  const value: WalletContextValue = {
    ...state,
    connect,
    disconnect,
    switchChain,
    openModal,
    closeModal,
    isModalOpen,
    chains,
    provider: new BrowserProvider(window.ethereum!)
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
      <WalletModal
        isOpen={isModalOpen}
        onClose={closeModal}
        wallets={wallets}
        onSelectWallet={connect}
        connecting={state.isConnecting}
        error={state.error}
      />
    </WalletContext.Provider>
  );
};

export default WalletProvider;