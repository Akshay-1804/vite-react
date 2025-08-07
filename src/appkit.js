import { cookieStorage, createStorage } from 'wagmi';
import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { mainnet, arbitrum } from '@reown/appkit/networks';

const projectId = '5a03e359c5594b299c67eacf691d7ad0'; // replace with actual ID
const metadata = {
  name: 'UAX',
  description: 'Web3 app with Reown',
  url: 'http://localhost:5173/',
  icons: ['https://avatars.githubusercontent.com/u/179229932'],
};
const networks = [mainnet, arbitrum];

const wagmiAdapter = new WagmiAdapter({ 
  storage:createStorage({
    storage: cookieStorage
  }),
  ssr: true,
  projectId, 
  networks });

const modal = createAppKit({
  adapters: [wagmiAdapter],
  networks,
  metadata,
  projectId,
  features: { 
    analytics: false,
    email : true,
    socials:['google','github','discord']
   },
   themeMode: 'dark'
});

// Export modal to use elsewhere
export { modal, wagmiAdapter, networks };
