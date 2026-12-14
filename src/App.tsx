import { lazy, Suspense, useEffect, useState } from 'react'
import { EcosystemStudio } from './components/EcosystemStudio'
import { Profile } from './components/Profile'
import { WalletSessionProvider, useWalletSession } from './contexts/WalletSessionContext'
import { WalletSessionProvider, useWalletSession } from './contexts/WalletSessionContext'

type Language = 'en' | 'tr'
type Tab = 'overview' | 'founder' | 'studio' | 'nftpool' | 'collectors' | 'marketplace' | 'testnet' | 'profile' | 'profile'

const Marketplace = lazy(() => import('./components/Marketplace').then(module => ({ default: module.Marketplace })))
const FounderCollection = lazy(() => import('./components/FounderCollection').then(module => ({ default: module.FounderCollection })))
const Collectors = lazy(() => import('./components/Collectors').then(module => ({ default: module.Collectors })))
const NFTPool = lazy(() => import('./components/NFTPool').then(module => ({ default: module.NFTPool })))
const Profile = lazy(() => import('./components/Profile').then(module => ({ default: module.Profile })))

const words = {
  en: {
    home: 'Overview', profile: 'My Profile', walletConnect: 'Connect wallet', studio: 'Studio', marketplace: 'Marketplace', founder: 'My Founder Collection', nftpool: 'My NFT Pool', collectors: 'Collectors', testnet: 'Testnet', profile: 'My Profile',
    eyebrow: 'MAVRION CLASSIC',
    title: 'Preserve automotive heritage. Create its digital future.',
    intro: 'A considered space for classic-car stories, vehicle records and original digital collectibles.',
    openStudio: 'Enter the studio',
    noteTitle: 'A clearer way to begin',
    note: 'Create a vehicle passport or develop an original digital collectible. Your work stays on this device until you choose to export it.',
    stepOne: '01', stepOneTitle: 'Record', stepOneText: 'Build a structured vehicle passport.',
    stepTwo: '02', stepTwoTitle: 'Create', stepTwoText: 'Prepare an original digital collectible.',
    stepThree: '03', stepThreeTitle: 'Preserve', stepThreeText: 'Keep your records and artwork together.',
    stepFour: '04', stepFourTitle: 'Founder Collection', stepFourText: 'Curated and managed only by the founder. Visitors may explore the pieces and submit offers; every sale requires the founder’s approval.',
    network: 'A MAVRION NETWORK project',
    footer: 'An independent digital heritage project. No vehicle ownership, investment or sale is implied.',
    tabLabel: 'Main sections', languageLabel: 'Change language',
    testnetTitle: 'Testnet tools',
    testnetIntro: 'Technical information only. NFT creation and minting are completed inside the Studio.',
    back: 'Back to overview',
  },
  tr: {
    home: 'Genel Bakış', profile: 'Profilim', walletConnect: 'Cüzdan bağla', studio: 'Stüdyo', marketplace: 'Pazar Yeri', founder: 'Kurucu Koleksiyonum', nftpool: 'NFT Havuzum', collectors: 'Koleksiyoncular', testnet: 'Test', profile: 'Profilim',
    eyebrow: 'MAVRION CLASSIC',
    title: 'Otomotiv mirasını koru. Dijital geleceğini oluştur.',
    intro: 'Klasik otomobil hikâyeleri, araç kayıtları ve özgün dijital koleksiyonlar için sade bir alan.',
    openStudio: 'Stüdyoya geç',
    noteTitle: 'Başlamak artık daha kolay',
    note: 'Bir araç pasaportu oluştur veya özgün bir dijital koleksiyon hazırla. Çalışmaların dışa aktarmayı seçene kadar bu cihazda kalır.',
    stepOne: '01', stepOneTitle: 'Kaydet', stepOneText: 'Düzenli bir araç pasaportu oluştur.',
    stepTwo: '02', stepTwoTitle: 'Üret', stepTwoText: 'Özgün bir dijital koleksiyon hazırla.',
    stepThree: '03', stepThreeTitle: 'Koru', stepThreeText: 'Kayıtlarını ve eserlerini birlikte sakla.',
    stepFour: '04', stepFourTitle: 'Kurucu Koleksiyonu', stepFourText: 'Yalnızca kurucu tarafından derlenir ve yönetilir. Ziyaretçiler eserleri inceleyip teklif sunabilir; her satış kurucunun onayını gerektirir.',
    network: 'MAVRION NETWORK projesi',
    footer: 'Bağımsız bir dijital miras projesi. Araç mülkiyeti, yatırım veya satış vaadi içermez.',
    tabLabel: 'Ana bölümler', languageLabel: 'Dili değiştir',
    testnetTitle: 'Test ağı araçları',
    testnetIntro: 'Yalnızca teknik bilgilendirme alanıdır. NFT hazırlama ve basım işlemleri Stüdyo içinde tamamlanır.',
    back: 'Genel bakışa dön',
  },
} as const

function CarMark() {
  return (
    <span className="brand-mark mavrion-brand-mark" aria-hidden="true">
      <span className="mavrion-orbit mavrion-orbit-one" />
      <span className="mavrion-orbit mavrion-orbit-two" />
      <span className="mavrion-emblem">M</span>
    </span>
  )
}

function getTabFromHash(): Tab {
  const section = window.location.hash.slice(1)
  return section === 'studio' || section === 'marketplace' || section === 'founder' || section === 'nftpool' || section === 'collectors' || section === 'testnet' || section === 'profile' ? section : 'overview'
}

function AppContent() {
  const [language, setLanguage] = useState<Language>('en')
  const [tab, setTab] = useState<Tab>(getTabFromHash)
  const { wallet, authenticated } = useWalletSession()
  const t = words[language]

  useEffect(() => {
    const syncTabFromUrl = () => setTab(getTabFromHash())
    window.addEventListener('hashchange', syncTabFromUrl)
    return () => window.removeEventListener('hashchange', syncTabFromUrl)
  }, [])

  const selectTab = (next: Tab) => {
    setTab(next)
    const nextHash = next === 'overview' ? '#top' : `#${next}`
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${nextHash}`)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell classic-minimal">
      <header className="topbar">
        <a className="brand" href="#top" onClick={() => setTab('overview')} aria-label="MAVRION CLASSIC">
          <CarMark />
          <span className="brand-copy"><strong>MAVRION</strong><small>CLASSIC</small></span>
        </a>
        <nav className="classic-tabs" aria-label={t.tabLabel} role="tablist">
          <button type="button" role="tab" aria-selected={tab === 'overview'} className={tab === 'overview' ? 'is-active' : ''} onClick={() => selectTab('overview')}>{t.home}</button>
          <button type="button" role="tab" aria-selected={tab === 'founder'} className={tab === 'founder' ? 'is-active' : ''} onClick={() => selectTab('founder')}>{t.founder}</button>
          <button type="button" role="tab" aria-selected={tab === 'studio'} className={tab === 'studio' ? 'is-active studio-tab' : 'studio-tab'} onClick={() => selectTab('studio')}><svg className="studio-tab-car" viewBox="0 0 56 32" aria-hidden="true"><path d="M4 22c1-3 3-5 6-5h3l4-6c2-3 5-4 9-4h8c4 0 7 2 9 5l3 5h3c3 0 5 2 6 5v3H4z" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round"/><path d="m17 17 4-6c1-2 3-3 6-3h7c3 0 5 1 7 4l3 5M5 22h46M10 18l-3-3m42 3 3-3" fill="none" stroke="#8bb9f1" strokeWidth="1.45" strokeLinecap="round"/><path d="M18 8h4m12 0h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><circle cx="15" cy="25" r="4" fill="#0b1420" stroke="currentColor" strokeWidth="1.7"/><circle cx="43" cy="25" r="4" fill="#0b1420" stroke="currentColor" strokeWidth="1.7"/><circle cx="15" cy="25" r="1.2" fill="#8bb9f1"/><circle cx="43" cy="25" r="1.2" fill="#8bb9f1"/></svg><span>{t.studio}</span></button>
          <button type="button" role="tab" aria-selected={tab === 'nftpool'} className={tab === 'nftpool' ? 'is-active' : ''} onClick={() => selectTab('nftpool')}>{t.nftpool}</button>
          <button type="button" role="tab" aria-selected={tab === 'collectors'} className={tab === 'collectors' ? 'is-active' : ''} onClick={() => selectTab('collectors')}>{t.collectors}</button>
          <button type="button" role="tab" aria-selected={tab === 'marketplace'} className={tab === 'marketplace' ? 'is-active' : ''} onClick={() => selectTab('marketplace')}>{t.marketplace}</button>
          <button type="button" role="tab" aria-selected={tab === 'testnet'} className={tab === 'testnet' ? 'is-active' : ''} onClick={() => selectTab('testnet')}>{t.testnet}</button>
        </nav>
        <button type="button" className="profile-wallet-button" onClick={() => selectTab('profile')} title={authenticated ? 'Verified member session' : 'Wallet connection'}>{wallet ? wallet.slice(0,6)+'…'+wallet.slice(-4) : t.walletConnect}</button>
        <button type="button" className={tab === 'profile' ? 'profile-header-button is-active' : 'profile-header-button'} onClick={() => selectTab('profile')}>{t.profile}{authenticated ? ' ✓' : ''}</button>
        <button type="button" className={`profile-header-button ${tab === 'profile' ? 'is-active' : ''}`} onClick={() => selectTab('profile')}>{t.profile}</button>
        {wallet && <button type="button" className="profile-wallet-button" onClick={() => selectTab('profile')} title={wallet}>{wallet.slice(0, 6)}…{wallet.slice(-4)}</button>}
        <button className="language-switch" onClick={() => setLanguage(language === 'en' ? 'tr' : 'en')} aria-label={t.languageLabel}>
          {language === 'en' ? 'TR' : 'EN'}
        </button>
      </header>

      <main id="top" className="classic-main">
        {tab === 'profile' && <section className="classic-workspace section-wrap"><button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button><Suspense fallback={<p className="tool-loading">Loading…</p>}><Profile language={language} /></Suspense></section>}
        {tab === 'overview' && (
          <>
            <section className="classic-hero section-wrap">
              <div className="classic-hero-copy">
                <p className="eyebrow">{t.eyebrow}</p>
                <h1>{t.title}</h1>
                <p className="lead">{t.intro}</p>
                <button className="button button-primary studio-entry-button" type="button" onClick={() => selectTab('studio')}><svg className="studio-entry-car" viewBox="0 0 56 32" aria-hidden="true"><path d="M3 22c1-3 3-5 6-5h4l5-7c2-2 4-3 8-3h8c4 0 7 2 9 5l3 5h3c3 0 5 2 6 5v3H3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/><path d="m16 17 5-7c1-1 3-2 5-2h8c3 0 5 1 7 4l3 5M5 22h46" fill="none" stroke="#8bb9f1" strokeWidth="1.5" strokeLinecap="round"/><circle cx="15" cy="25" r="4" fill="#0b1420" stroke="currentColor" strokeWidth="1.7"/><circle cx="43" cy="25" r="4" fill="#0b1420" stroke="currentColor" strokeWidth="1.7"/></svg><span>{t.openStudio}</span><span className="studio-entry-arrow" aria-hidden="true">↗</span></button>
                <p className="parent-brand">{t.network}</p>
              </div>
              <div className="classic-hero-art original-mavrion-art token-emblem-art" aria-label="MAVRION TOKEN emblem">
                <div className="token-mark" aria-hidden="true"><div className="token-orbit orbit-one"></div><div className="token-orbit orbit-two"></div><div className="token-core">M</div></div>
                <div className="original-mavrion-signature">
                  <strong>MAVRION</strong>
                  <span>WEB3 <i>·</i> NFT <i>·</i> RWA</span>
                  <small>THREE TECHNOLOGIES. ONE ECOSYSTEM.</small>
                </div>
              </div>
            </section>

            <section className="classic-intro section-wrap">
              <div className="classic-intro-heading">
                <p className="eyebrow">{language === 'tr' ? 'MAVRION CLASSIC' : 'THE EXPERIENCE'}</p>
                <h2>{t.noteTitle}</h2>
                <p>{t.note}</p>
              </div>
              <div className="classic-steps">
                <article><span>{t.stepOne}</span><h3>{t.stepOneTitle}</h3><p>{t.stepOneText}</p></article>
                <article><span>{t.stepTwo}</span><h3>{t.stepTwoTitle}</h3><p>{t.stepTwoText}</p></article>
                <article><span>{t.stepThree}</span><h3>{t.stepThreeTitle}</h3><p>{t.stepThreeText}</p></article>
                <article><span>{t.stepFour}</span><h3>{t.stepFourTitle}</h3><p>{t.stepFourText}</p></article>
              </div>
            </section>


          </>
        )}

        {tab === 'studio' && (
          <section className="classic-workspace section-wrap" role="tabpanel">
            <button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button>
            <EcosystemStudio language={language} />
          </section>
        )}

        {tab === 'marketplace' && (
          <section className="classic-workspace section-wrap" role="tabpanel">
            <button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button>
            <Suspense fallback={<p className="tool-loading">Loading…</p>}>
              <Marketplace language={language} onOpenStudio={() => selectTab('studio')} onOpenTestnet={() => selectTab('testnet')} />
            </Suspense>
          </section>
        )}

        {tab === 'nftpool' && (<section className="classic-workspace section-wrap" role="tabpanel"><button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button><Suspense fallback={<p className="tool-loading">Loading…</p>}><NFTPool language={language} onOpenMarketplace={() => selectTab('marketplace')} onOpenCollectors={() => selectTab('collectors')} /></Suspense></section>)}

        {tab === 'founder' && (<section className="classic-workspace section-wrap" role="tabpanel"><button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button><Suspense fallback={<p className="tool-loading">Loading…</p>}><FounderCollection language={language} /></Suspense></section>)}

        {tab === 'collectors' && (<section className="classic-workspace section-wrap" role="tabpanel"><button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button><Suspense fallback={<p className="tool-loading">Loading…</p>}><Collectors language={language} /></Suspense></section>)}

        {tab === 'profile' && (<section className="classic-workspace section-wrap" role="tabpanel"><button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button><Profile language={language} /></section>)}

        {tab === 'testnet' && (
          <section className="classic-workspace section-wrap" role="tabpanel">
            <button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button>
            <div className="classic-testnet-intro"><p className="eyebrow">{t.testnet}</p><h1>{t.testnetTitle}</h1><p>{t.testnetIntro}</p></div>
            <p className="testnet-note">{language === 'tr' ? 'NFT basımı için Stüdyo bölümüne dön. Eserini açıp “Shasta Test Ağı’nda NFT basımını başlat” düğmesini kullan. NFT işlemi başka bir sekmede yapılmaz.' : 'Return to Studio to mint an NFT. Open your artwork and choose “Mint NFT on Shasta Testnet”. NFT minting is not performed in a separate tab.'}</p>
          </section>
        )}
      </main>

      <footer className="footer section-wrap classic-footer">
        <div className="footer-brand"><span className="brand-mark">M</span><strong>MAVRION CLASSIC</strong></div>
        <p>{t.footer}</p>
        <small>BEYOND EVERY NETWORK</small>
      </footer>
    </div>
  )
}

function App() {
  return <WalletSessionProvider><AppContent /></WalletSessionProvider>
}

export default function App() { return <WalletSessionProvider><AppContent /></WalletSessionProvider> }
