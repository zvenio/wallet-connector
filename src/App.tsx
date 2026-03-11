/*
 * @Author: 赵泽文
 * @Date: 2026-03-10 21:35:08
 * @LastEditors: 赵泽文
 * @LastEditTime: 2026-03-11 17:45:54
 * @Description: file content
 */
import { metaMaskWallet } from './wallet-sdk/connectors/metamask';
import { WalletProvider } from './wallet-sdk/providers/WalletProvider';
import ConnectButton from './wallet-sdk/components/ConnectBuuton';

const chains = [
  {
    id: 11155111,
    name: 'Sepolia',
    rpcUrl: 'https://sepolia.infura.io/v3/d8ed0bd1de8242d998a1405b6932ab33',
    currency: {
      name: 'Sepolia Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    blockExplorer: {
      name: 'Etherscan',
      url: 'https://sepolia.etherscan.io',
    },
  },
];

const wallets = [metaMaskWallet];

function App() {
  const handleConnect = (address: string, chainId: number) => {
    console.log('connect', address, chainId);
  };
  const handleDisconnect = () => {
    console.log('disconnect');
  };
  const handleChainSwitch = (fromChainId: number, toChainId: number) => {
    console.log('chainSwitch', fromChainId, toChainId);
  };
  const handleBalanceChange = (balance: string) => {
    console.log('balanceChange', balance);
  };
  return (
    <>
      <WalletProvider chains={chains} wallets={wallets}>
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Wallet SDK
              </h1>
            </div>

            <div className="space-y-6">
              <div className="flex justify-center">
                <div className="mb-4 min-w-0 overflow-hidden">
                  <ConnectButton 
                    onConnect={handleConnect}
                    onDisconnect={handleDisconnect}
                    onChainSwitch={handleChainSwitch}
                    onBalanceChange={handleBalanceChange}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </WalletProvider>
    </>
  )
}

export default App
