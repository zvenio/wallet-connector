/*
 * @Author: 赵泽文
 * @Date: 2026-03-11 11:21:53
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 17:37:34
 * @Description: file content
 */
import { BrowserProvider } from 'ethers';

export interface Wallet {
  id: string;
  name: string;
  icon: React.ReactNode;
  connector: () => Promise<any>;
  installed?: boolean;
  downloadUrl?: string;
  description?: string;
}

export interface Chain {
  id: number;
  name: string;
  rpcUrl: string;
  currency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  blockExplorer?: {
    name: string;
    url: string;
  };
}

export interface WalletState {
  address: string | null;
  chainId: number | null;
  isConnecting: boolean;
  isConnected: boolean;
  ensName: string | null;
  error: Error | null;
}

export interface WalletContextValue extends WalletState {
  connect: (walletId: string) => Promise<void>;
  disconnect: () => Promise<void>;
  switchChain: (chainId: number) => Promise<void>;
  openModal: () => void;
  closeModal: () => void;
  isModalOpen: boolean;
  provider: BrowserProvider | null;
  chains: Chain[];
}

export interface WalletProviderProps {
  children: React.ReactNode;
  chains: Chain[];
  wallets: Wallet[];
  autoConnect?: boolean;
}

export interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallets: Wallet[];
  onSelectWallet: (walletId: string) => Promise<void>;
  connecting: boolean;
  error: Error | null;
}

export interface ConnectButtonProps {
  label?: string;
  onConnect?: (address: string, chainId: number) => void;
  onDisconnect?: () => void;
  onChainSwitch?: (fromChainId: number, toChainId: number) => void;
  showBalance?: boolean;
  onBalanceChange?: (balance: string) => void;
}

export interface ConnectButtonRenderProps {
  isConnected: boolean;
  isConnecting: boolean;
  address: string | null;
  ensName: string | null;
  balance: string | null;
  chainId: number | null;
  currentChain: Chain | null;
  chains: Chain[];
  connect: () => void;
  disconnect: () => void;
  switchChain: (chainId: number) => Promise<void>;
  isDropdownOpen: boolean;
  setIsDropdownOpen: (open: boolean) => void;
  error: Error | null;
}



