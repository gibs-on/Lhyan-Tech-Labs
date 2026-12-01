/**
 * Payment configuration for Lhyan Tech Labs
 * Edit these values to update payment details across the entire site.
 */

export interface PaymentMethod {
  id: string
  label: string
  icon: string
  description: string
}

export interface MpesaConfig {
  tillNumber: string
  storeName: string
  instructions: string[]
}

export interface CryptoWallet {
  id: string
  label: string
  network: string
  address: string
  icon: string
}

export interface BankConfig {
  bankName: string
  accountName: string
  accountNumber: string
  branchCode: string
  swiftCode: string
}

export const DEPOSIT_PERCENTAGE = 0.5 // 50% deposit

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'mpesa',
    label: 'M-Pesa (Till Number)',
    icon: '📱',
    description: 'Pay via Safaricom M-Pesa Buy Goods. Instant confirmation.',
  },
  {
    id: 'crypto',
    label: 'Crypto Wallet',
    icon: '🪙',
    description: 'Pay with USDT, BTC, ETH or SOL. Send to our wallet address below.',
  },
  {
    id: 'bank',
    label: 'Card / Bank Transfer',
    icon: '🏦',
    description: 'Direct bank transfer or card payment. May take 1-2 business days to confirm.',
  },
]

export const mpesaConfig: MpesaConfig = {
  tillNumber: '9876543',
  storeName: 'Lhyan Technologies Labs',
  instructions: [
    'Open M-Pesa on your phone.',
    'Select "Lipa na M-Pesa" then "Buy Goods and Services".',
    'Enter Till Number: 9876543',
    'Enter the deposit amount shown above.',
    'Enter your M-Pesa PIN and confirm.',
    'Copy the M-Pesa confirmation code (e.g. SJK7Y8Z2RW) and paste it below.',
  ],
}

export const cryptoWallets: CryptoWallet[] = [
  {
    id: 'usdt-trc20',
    label: 'USDT (TRC-20)',
    network: 'Tron Network',
    address: 'TLhyanTechLabsUSDTTRC20WalletXXXXXX',
    icon: '💵',
  },
  {
    id: 'usdt-erc20',
    label: 'USDT / ETH (ERC-20)',
    network: 'Ethereum Network',
    address: '0xLhyanTechLabsETHWallet000000000000',
    icon: '⟠',
  },
  {
    id: 'btc',
    label: 'Bitcoin (BTC)',
    network: 'Bitcoin Network',
    address: 'bc1qlhyantechlabsbtcwalletxxxxxxxx',
    icon: '₿',
  },
  {
    id: 'sol',
    label: 'Solana (SOL)',
    network: 'Solana Network',
    address: 'LhyanTechLabsSolanaWalletXXXXXXXXXX',
    icon: '◎',
  },
]

export const bankConfig: BankConfig = {
  bankName: 'Equity Bank Kenya',
  accountName: 'Lhyan Technologies Labs',
  accountNumber: '01XXXXXXXXXX',
  branchCode: '68000',
  swiftCode: 'EABORKE1',
}

/**
 * Generate a unique order reference code
 */
export function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const prefix = 'LTL'
  let code = ''
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `${prefix}-${code}`
}
