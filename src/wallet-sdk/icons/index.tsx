/*
 * @Author: 赵泽文
 * @Date: 2026-03-08 17:06:43
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 17:25:04
 * @Description: file content
 */
import React from 'react';
import { Wallet } from 'lucide-react';

export const MetaMaskIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.1003 3L13.6 8.4L15.1 5.1L21.1003 3Z" fill="#E17726" stroke="#E17726" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2.89966 3L10.3 8.5L8.89966 5.1L2.89966 3Z" fill="#E27625" stroke="#E27625" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18.2 16.6L16.1 20.2L20.7 21.5L22 16.7L18.2 16.6Z" fill="#E27625" stroke="#E27625" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 16.7L3.3 21.5L7.9 20.2L5.8 16.6L2 16.7Z" fill="#E27625" stroke="#E27625" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7.6 10.6L6.3 12.8L10.8 13L10.7 8.1L7.6 10.6Z" fill="#E27625" stroke="#E27625" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.4 10.6L13.2 8L13.2 13L17.7 12.8L16.4 10.6Z" fill="#E27625" stroke="#E27625" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M7.9 20.2L10.5 18.8L8.2 16.7L7.9 20.2Z" fill="#E27625" stroke="#E27625" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M13.5 18.8L16.1 20.2L15.8 16.7L13.5 18.8Z" fill="#E27625" stroke="#E27625" strokeWidth="0.25" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const DefaultWalletIcon: React.FC = () => (
  <Wallet size={24} />
);