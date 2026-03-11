/*
 * @Author: 赵泽文
 * @Date: 2026-03-11 14:01:57
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 14:15:36
 * @Description: 使用钱包hook
 */
import { useContext, createContext } from "react";
import type { WalletContextValue } from "../types";

export const WalletContext = createContext<WalletContextValue>({
  address: null,
  chainId: null,
  isConnecting: false,
  isConnected: false,
  ensName: null,
  error: null,
  connect: async () => {},
  disconnect: async () => {},
  switchChain: async () => {},
  openModal: () => {},
  closeModal: () => {},
  isModalOpen: false,
  provider: null,
  chains: [],
});

export const useWallet = () => {
  const ctx = useContext(WalletContext);
  if (!ctx) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return ctx;
}