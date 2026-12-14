import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { TrustAdapter } from '@tronweb3/tronwallet-adapter-trust'
import { TronLinkAdapter } from '@tronweb3/tronwallet-adapter-tronlink'

type WalletAdapter = any
type WalletSessionValue = {
  adapter: WalletAdapter | null
  wallet: string
  connecting: boolean
  authenticated: boolean
  csrfToken: string
  memberRole: string
  apiError: string
  connectTrust: () => Promise<string>
  connectTronLink: () => Promise<string>
  signIn: () => Promise<void>
  disconnect: () => Promise<void>
  saveMemberProfile: (profile: { alias:string; bio:string; region:string; interests:string[]; visibility:'private'|'public' }) => Promise<void>
}
const WalletSessionContext = createContext<WalletSessionValue | null>(null)
const API_BASE = ((import.meta as ImportMeta & { env?: { VITE_API_BASE_URL?: string } }).env?.VITE_API_BASE_URL || '/api').replace(/\/$/, '')

export function WalletSessionProvider({ children }: { children: ReactNode }) {
  const trust = useMemo(() => new TrustAdapter({ checkTimeout: 15000, openAppWithDeeplink: false, openUrlWhenWalletNotFound: false }), [])
  const tronlink = useMemo(() => new TronLinkAdapter(), [])
  const [adapter, setAdapter] = useState<WalletAdapter | null>(null)
  const [wallet, setWallet] = useState('')
  const [connecting, setConnecting] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [csrfToken, setCsrfToken] = useState('')
  const [memberRole, setMemberRole] = useState('member')
  const [apiError, setApiError] = useState('')

  async function connect(next: WalletAdapter) {
    setConnecting(true)
    setApiError('')
    try {
      const previousAdapter = adapter
      await next.connect()
      if (!next.address) throw new Error('Wallet returned no TRON address.')
      const nextWallet = next.address as string
      if (previousAdapter && previousAdapter !== next) { try { await previousAdapter.disconnect() } catch {} }
      if (authenticated && csrfToken && wallet !== nextWallet) {
        try { await fetch(API_BASE + '/v1/auth/logout', { method:'POST', credentials:'include', headers:{'x-csrf-token':csrfToken} }) } catch {}
        setAuthenticated(false); setCsrfToken(''); setMemberRole('member')
      }
      setAdapter(next)
      setWallet(nextWallet)
      try {
        const meResponse = await fetch(API_BASE + '/v1/me', { credentials:'include' })
        const me = meResponse.ok ? await meResponse.json() as {authenticated:boolean;wallet?:string;role?:string} : null
        if (me?.authenticated && me.wallet === nextWallet) {
          const csrfResponse = await fetch(API_BASE + '/v1/auth/csrf', { credentials:'include' })
          const csrf = csrfResponse.ok ? await csrfResponse.json() as {csrfToken:string} : null
          if (csrf?.csrfToken) { setAuthenticated(true); setCsrfToken(csrf.csrfToken); setMemberRole(me.role || 'member') }
          else { setAuthenticated(false); setCsrfToken('') }
        } else { setAuthenticated(false); setCsrfToken(''); setMemberRole('member') }
      } catch { setAuthenticated(false); setCsrfToken(''); setMemberRole('member') }
      return nextWallet
    } finally { setConnecting(false) }
  }

  async function signIn() {
    if (!adapter || !wallet) throw new Error('Önce cüzdanını bağla.')
    setApiError('')
    const challengeResponse = await fetch(API_BASE + '/v1/auth/challenge', {
      method:'POST', credentials:'include', headers:{'content-type':'application/json'},
      body:JSON.stringify({address:wallet}),
    })
    if (!challengeResponse.ok) throw new Error('Üyelik sunucusu doğrulama isteğini kabul etmedi.')
    const challenge = await challengeResponse.json() as { message:string }
    if (typeof challenge.message !== 'string' || !challenge.message) throw new Error('Sunucu geçerli imza mesajı döndürmedi.')
    const signature = await adapter.signMessage(challenge.message)
    const verifyResponse = await fetch(API_BASE + '/v1/auth/verify', {
      method:'POST', credentials:'include', headers:{'content-type':'application/json'},
      body:JSON.stringify({address:wallet,message:challenge.message,signature}),
    })
    if (!verifyResponse.ok) throw new Error('Cüzdan imzası doğrulanamadı veya sunucuya ulaşılamadı.')
    const verified = await verifyResponse.json() as {authenticated:boolean;csrfToken:string;role:string}
    if (!verified.authenticated || !verified.csrfToken) throw new Error('Sunucu üyelik oturumu oluşturamadı.')
    setCsrfToken(verified.csrfToken)
    setMemberRole(verified.role || 'member')
    setAuthenticated(true)
  }

  async function disconnect() {
    if (authenticated && csrfToken) {
      try { await fetch(API_BASE + '/v1/auth/logout', { method:'POST', credentials:'include', headers:{'x-csrf-token':csrfToken} }) } catch {}
    }
    const current = adapter
    setAdapter(null); setWallet(''); setAuthenticated(false); setCsrfToken(''); setMemberRole('member')
    if (current) { try { await current.disconnect() } catch {} }
  }

  async function saveMemberProfile(profile: { alias:string; bio:string; region:string; interests:string[]; visibility:'private'|'public' }) {
    if (!authenticated || !csrfToken) throw new Error('Önce cüzdan imzasıyla üyeliğe giriş yap.')
    const response = await fetch(API_BASE + '/v1/me/profile', {
      method:'PUT', credentials:'include',
      headers:{'content-type':'application/json','x-csrf-token':csrfToken},
      body:JSON.stringify(profile),
    })
    if (!response.ok) throw new Error('Profil sunucuya kaydedilemedi.')
  }



  const value: WalletSessionValue = {
    adapter,wallet,connecting,authenticated,csrfToken,memberRole,apiError,
    connectTrust:()=>connect(trust), connectTronLink:()=>connect(tronlink),
    signIn,disconnect,saveMemberProfile,
  }
  return <WalletSessionContext.Provider value={value}>{children}</WalletSessionContext.Provider>
}

export function useWalletSession() {
  const value = useContext(WalletSessionContext)
  if (!value) throw new Error('useWalletSession must be used inside WalletSessionProvider.')
  return value
}
