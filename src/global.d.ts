/*
 * @Author: 赵泽文
 * @Date: 2026-03-11 11:54:00
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 17:21:27
 * @Description: file content
 */
import type { Eip1193Provider } from 'ethers';

interface EthereumType extends Eip1193Provider {
  isMetaMask?: boolean;
  on: (event: string, callback: (arg: any) => void) => void;
}

declare global {
  interface Window {
    /** 注入的 EIP-1193 钱包 Provider，与 ethers BrowserProvider 入参类型一致 */
    ethereum?: EthereumType;
  }
}