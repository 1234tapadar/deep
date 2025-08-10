import * as bip39 from 'bip39';
export const generateWallet = () => bip39.generateMnemonic();