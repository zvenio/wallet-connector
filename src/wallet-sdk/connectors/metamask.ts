/*
 * @Author: 赵泽文
 * @Date: 2026-03-11 15:03:19
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 17:22:00
 * @Description: metamask连接配置
 */
import { ethers } from 'ethers';
import type { Wallet } from '../types';
import { isMetaMaskInstalled } from '../utils';

const connectMetaMask = async (): Promise<any> => {
  if (!isMetaMaskInstalled() || !window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  try {
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    if (!accounts || accounts.length === 0) {
      throw new Error('No accounts found');
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();
    const { chainId } = await provider.getNetwork();

    window.ethereum?.on('accountsChanged', (newAccounts: string[]) => {
      if (newAccounts.length === 0) {
        window.dispatchEvent(new CustomEvent('wallet_disconnected'));
      } else {
        window.dispatchEvent(
          new CustomEvent('wallet_accountsChanged', {
            detail: { accounts: newAccounts },
          })
        )
      }
    });

    window.ethereum?.on('chainChanged', (chainIdHex: string) => {
      const newChainId = parseInt(chainIdHex, 16);
      window.dispatchEvent(new CustomEvent('wallet_chainChanged', {
        detail: { chainId: newChainId },
      }));
    });

    return {
      provider,
      signer,
      address,
      chainId
    };
  } catch (error) {
    throw new Error('MetaMask connection error:', error as Error);
  }
};

export const metaMaskWallet: Wallet = {
  id: 'metamask',
  name: 'MetaMask',
  icon: null,
  connector: connectMetaMask,
  installed: isMetaMaskInstalled(),
  downloadUrl: 'https://metamask.io/download/',
  description: 'Connect to your MetaMask Wallet',
};