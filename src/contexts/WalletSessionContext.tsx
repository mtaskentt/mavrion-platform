import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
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
      if (adapter && adapter !== next) { try { await adapter.disconnect() } catch {} }
      await next.connect()
      if (!next.address) throw new Error('Wallet returned no TRON address.')
      setAdapter(next)
      setWallet(next.address)
      setAuthenticated(false)
      setCsrfToken('')
      return next.address as string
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

  useEffect(() => {
    let active = true
    async function restore() {
      try {
        const me = await fetch(API_BASE + '/v1/me', { credentials:'include' })
        if (!me.ok) return
        const data = await me.json() as {authenticated:boolean;wallet?:string;role?:string}
        if (!active || !data.authenticated) return
        const csrf = await fetch(API_BASE + '/v1/auth/csrf', { credentials:'include' })
        if (!csrf.ok) return
        const token = await csrf.json() as {csrfToken:string}
        if (!active || !token.csrfToken) return
        setAuthenticated(true); setWallet(data.wallet || ''); setMemberRole(data.role || 'member'); setCsrfToken(token.csrfToken)
      } catch { /* API may not be deployed yet. */ }
    }
    void restore()
    return () => { active = false }
  }, [])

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
