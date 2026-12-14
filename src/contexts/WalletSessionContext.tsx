import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { TrustAdapter } from '@tronweb3/tronwallet-adapter-trust'
import { TronLinkAdapter } from '@tronweb3/tronwallet-adapter-tronlink'

type WalletAdapter = any
type WalletSessionValue = {
  adapter: WalletAdapter | null
  wallet: string
  connecting: boolean
  connectTrust: () => Promise<string>
  connectTronLink: () => Promise<string>
  disconnect: () => Promise<void>
}
const WalletSessionContext = createContext<WalletSessionValue | null>(null)

export function WalletSessionProvider({ children }: { children: ReactNode }) {
  const trust = useMemo(() => new TrustAdapter({ checkTimeout: 15000, openAppWithDeeplink: false, openUrlWhenWalletNotFound: false }), [])
  const tronlink = useMemo(() => new TronLinkAdapter(), [])
  const [adapter, setAdapter] = useState<WalletAdapter | null>(null)
  const [wallet, setWallet] = useState('')
  const [connecting, setConnecting] = useState(false)

  async function connect(next: WalletAdapter) {
    setConnecting(true)
    try {
      if (adapter && adapter !== next) { try { await adapter.disconnect() } catch {} }
      await next.connect()
      if (!next.address) throw new Error('Wallet returned no TRON address.')
      setAdapter(next)
      setWallet(next.address)
      return next.address as string
    } finally {
      setConnecting(false)
    }
  }

  async function disconnect() {
    const current = adapter
    setAdapter(null)
    setWallet('')
    if (current) { try { await current.disconnect() } catch {} }
  }

  const value: WalletSessionValue = {
    adapter, wallet, connecting,
    connectTrust: () => connect(trust),
    connectTronLink: () => connect(tronlink),
    disconnect,
  }
  return <WalletSessionContext.Provider value={value}>{children}</WalletSessionContext.Provider>
}

export function useWalletSession() {
  const value = useContext(WalletSessionContext)
  if (!value) throw new Error('useWalletSession must be used inside WalletSessionProvider.')
  return value
}
