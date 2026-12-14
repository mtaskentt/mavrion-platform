import { useState } from 'react'
import { useWalletSession } from '../contexts/WalletSessionContext'
import { CollectorProfileDraft } from './CollectorProfileDraft'

type Language = 'en' | 'tr'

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
  const { adapter, wallet, connecting, connectTrust, connectTronLink, disconnect } = useWalletSession()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')



  return <section className="mavrion-profile-page">
    <header className="mavrion-profile-heading">
      <p className="eyebrow">{t.eyebrow}</p>
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
    </header>
    <section className="mavrion-profile-wallet">
      <div className="marketplace-wallet-actions">
        <button className="button button-primary" disabled={busy || connecting} onClick={() => void connectTrust().catch(cause => setError(cause instanceof Error ? cause.message : String(cause)))}>{busy ? t.busy : t.connectTrust}</button>
        <button className="button button-quiet" disabled={busy || connecting} onClick={() => void connectTronLink().catch(cause => setError(cause instanceof Error ? cause.message : String(cause)))}>{t.connectTron}</button>
        {wallet && <button className="button button-quiet" disabled={busy || connecting} onClick={() => void disconnect()}>{t.disconnect}</button>}
      </div>
      {wallet && <p className="marketplace-wallet">{t.wallet}: {wallet}</p>}
      <p className="marketplace-help">{t.authPending}</p>
      {error && <p className="testnet-error" role="alert">{error}</p>}
    </section>
    <CollectorProfileDraft language={language} />
    <p className="mavrion-profile-note">{t.private}</p>
  </section>
}
