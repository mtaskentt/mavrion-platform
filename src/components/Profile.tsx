import { useMemo, useState } from 'react'
import { TrustAdapter } from '@tronweb3/tronwallet-adapter-trust'
import { TronLinkAdapter } from '@tronweb3/tronwallet-adapter-tronlink'
import { CollectorProfileDraft } from './CollectorProfileDraft'

type Language = 'en' | 'tr'
type Adapter = InstanceType<typeof TrustAdapter> | InstanceType<typeof TronLinkAdapter>

const copy = {
  tr: {
    eyebrow: 'MAVRION CLASSIC · ÜYELİK', title: 'Profilim', intro: 'MAVRION CLASSIC topluluğundaki profil alanın.',
    connectTrust: 'Trust Wallet bağla', connectTron: 'TronLink bağla', disconnect: 'Cüzdan bağlantısını kes',
    wallet: 'Bağlı cüzdan', authPending: 'Bu bağlantı henüz üyelik girişi değildir. Güvenli üyelik için sunucu imza doğrulaması henüz kurulmadı.',
    private: 'Profil taslağı şimdilik yalnızca bu cihazda saklanır. Sunucu üyeliği ve diğer sekmelerle ortak profil bağlantısı sonraki entegrasyon aşamasıdır.',
    busy: 'Cüzdan açılıyor…',
  },
  en: {
    eyebrow: 'MAVRION CLASSIC · MEMBERSHIP', title: 'My Profile', intro: 'Your profile space in the MAVRION CLASSIC community.',
    connectTrust: 'Connect Trust Wallet', connectTron: 'Connect TronLink', disconnect: 'Disconnect wallet',
    wallet: 'Connected wallet', authPending: 'This connection is not a membership login yet. Server-side signature verification has not been deployed.',
    private: 'The profile draft is currently stored on this device only. Server membership and shared profile integration across sections are the next integration phase.',
    busy: 'Opening wallet…',
  },
}

export function Profile({ language }: { language: Language }) {
  const t = copy[language]
  const trust = useMemo(() => new TrustAdapter({ checkTimeout: 15000, openAppWithDeeplink: false, openUrlWhenWalletNotFound: false }), [])
  const tronlink = useMemo(() => new TronLinkAdapter(), [])
  const [wallet, setWallet] = useState('')
  const [activeAdapter, setActiveAdapter] = useState<Adapter | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function connect(adapter: Adapter) {
    setBusy(true)
    setError('')
    try {
      await adapter.connect()
      if (!adapter.address) throw new Error('Wallet returned no address.')
      setWallet(adapter.address)
      setActiveAdapter(adapter)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause))
    } finally {
      setBusy(false)
    }
  }

  return <section className="mavrion-profile-page">
    <header className="mavrion-profile-heading">
      <p className="eyebrow">{t.eyebrow}</p>
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
    </header>
    <section className="mavrion-profile-wallet">
      <div className="marketplace-wallet-actions">
        <button className="button button-primary" disabled={busy} onClick={() => void connect(trust)}>{busy ? t.busy : t.connectTrust}</button>
        <button className="button button-quiet" disabled={busy} onClick={() => void connect(tronlink)}>{t.connectTron}</button>
        {wallet && <button className="button button-quiet" disabled={busy} onClick={() => { void activeAdapter?.disconnect(); setActiveAdapter(null); setWallet('') }}>{t.disconnect}</button>}
      </div>
      {wallet && <p className="marketplace-wallet">{t.wallet}: {wallet}</p>}
      <p className="marketplace-help">{t.authPending}</p>
      {error && <p className="testnet-error" role="alert">{error}</p>}
    </section>
    <CollectorProfileDraft language={language} />
    <p className="mavrion-profile-note">{t.private}</p>
  </section>
}
