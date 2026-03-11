/*
 * @Author: 赵泽文
 * @Date: 2026-03-11 14:14:28
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 17:21:56
 * @Description: file content
 */
import { ethers } from 'ethers';
/**
 * 获取缓存值
 * @param key 缓存key
 * @returns 缓存值
 */
export const getStorageItem = <T>(key: string): T | null => {
  const item = localStorage.getItem(key);
  if (!item) return null;
  
  try {
    const { value, expiry } = JSON.parse(item);
    if (expiry && new Date().getTime() > expiry) {
      localStorage.removeItem(key);
      return null;
    }
    return value as T;
  } catch (error) {
    console.error('Error getting storage item:', error);
    return null;
  }
};

/**
 * 设置缓存值
 * @param key 缓存key
 * @param value 缓存值
 * @param expiryInHours 缓存过期时间（小时）
 */
export const setStorageItem = <T>(
  key: string,
  value: T,
  expiryInHours?: number
): void => {
  const item = {
    value,
    expiry: expiryInHours
      ? new Date().getTime() + expiryInHours * 60 * 60 * 1000
      : null,
  };
  
  localStorage.setItem(key, JSON.stringify(item));
};

/**
 * 判断metamask是否安装
 * 
 */
export const isMetaMaskInstalled = (): boolean => {
  return typeof window !== 'undefined' && 
    typeof window.ethereum !== 'undefined' && 
    window.ethereum.isMetaMask === true;
};

/**
 * Truncates an Ethereum address to a displayable format
 * @param address Full Ethereum address
 * @param startLength Number of characters to show at start
 * @param endLength Number of characters to show at end
 * @returns Truncated address string
 */
export const truncateAddress = (
  address: string,
  startLength = 4,
  endLength = 4
): string => {
  if (!address) return '';
  
  const start = address.substring(0, startLength + 2);
  const end = address.substring(address.length - endLength);
  
  return `${start}...${end}`;
};

/**
 * Format ETH value to readable format
 * @param value Value in wei
 * @param decimals Number of decimals to display
 * @returns Formatted ETH value with symbol
 */
export const formatEther = (
  value: bigint,
  decimals = 4
): string => {
  if (!value) return '0 ETH';
  
  const formatted = parseFloat(ethers.formatEther(value.toString()))
    .toFixed(decimals)
    .replace(/\.?0+$/, ''); // Remove trailing zeros
  
  return `${formatted} ETH`;
};

/**
 * Get network name from chain ID
 * @param chainId Ethereum chain ID
 * @returns Network name
 */
export const getNetworkName = (chainId: number): string => {
  const networks: Record<number, string> = {
    1: 'Ethereum',
    5: 'Goerli',
    11155111: 'Sepolia',
    137: 'Polygon',
    80001: 'Mumbai',
    42161: 'Arbitrum',
    10: 'Optimism',
    56: 'BSC',
    43114: 'Avalanche',
  };
  
  return networks[chainId] || `Chain ${chainId}`;
};