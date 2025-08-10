import { ethers } from 'ethers';
export const connectToChain = () => {
  const provider = new ethers.JsonRpcProvider('YOUR_TESTNET_RPC_URL');
  return provider;
};