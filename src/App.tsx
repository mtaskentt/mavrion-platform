import { lazy, Suspense, useEffect, useState } from 'react'
import { EcosystemStudio } from './components/EcosystemStudio'

type Language = 'en' | 'tr'
type Tab = 'overview' | 'studio' | 'testnet'

const TestnetMintPanel = lazy(() => import('./components/TestnetMintPanel').then(module => ({ default: module.TestnetMintPanel })))

const words = {
  en: {
    home: 'Overview', studio: 'Studio', testnet: 'Testnet',
    eyebrow: 'MAVRION CLASSIC',
    title: 'Preserve automotive heritage. Create its digital future.',
    intro: 'A considered space for classic-car stories, vehicle records and original digital collectibles.',
    openStudio: 'Enter the studio',
    noteTitle: 'A clearer way to begin',
    note: 'Create a vehicle passport or develop an original digital collectible. Your work stays on this device until you choose to export it.',
    stepOne: '01', stepOneTitle: 'Record', stepOneText: 'Build a structured vehicle passport.',
    stepTwo: '02', stepTwoTitle: 'Create', stepTwoText: 'Prepare an original digital collectible.',
    stepThree: '03', stepThreeTitle: 'Preserve', stepThreeText: 'Keep your records and artwork together.',
    network: 'A MAVRION NETWORK project',
    footer: 'An independent digital heritage project. No vehicle ownership, investment or sale is implied.',
    tabLabel: 'Main sections', languageLabel: 'Change language',
    testnetTitle: 'Testnet tools',
    testnetIntro: 'Technical tools for test transactions only. Nothing is deployed to mainnet from this section.',
    back: 'Back to overview',
  },
  tr: {
    home: 'Genel Bakış', studio: 'Stüdyo', testnet: 'Test Ağı',
    eyebrow: 'MAVRION CLASSIC',
    title: 'Otomotiv mirasını koru. Dijital geleceğini oluştur.',
    intro: 'Klasik otomobil hikâyeleri, araç kayıtları ve özgün dijital koleksiyonlar için sade bir alan.',
    openStudio: 'Stüdyoya geç',
    noteTitle: 'Başlamak artık daha kolay',
    note: 'Bir araç pasaportu oluştur veya özgün bir dijital koleksiyon hazırla. Çalışmaların dışa aktarmayı seçene kadar bu cihazda kalır.',
    stepOne: '01', stepOneTitle: 'Kaydet', stepOneText: 'Düzenli bir araç pasaportu oluştur.',
    stepTwo: '02', stepTwoTitle: 'Üret', stepTwoText: 'Özgün bir dijital koleksiyon hazırla.',
    stepThree: '03', stepThreeTitle: 'Koru', stepThreeText: 'Kayıtlarını ve eserlerini birlikte sakla.',
    network: 'MAVRION NETWORK projesi',
    footer: 'Bağımsız bir dijital miras projesi. Araç mülkiyeti, yatırım veya satış vaadi içermez.',
    tabLabel: 'Ana bölümler', languageLabel: 'Dili değiştir',
    testnetTitle: 'Test ağı araçları',
    testnetIntro: 'Yalnızca test işlemleri için teknik araçlar. Bu bölümden ana ağa dağıtım yapılmaz.',
    back: 'Genel bakışa dön',
  },
} as const

function CarMark() {
  return (
    <span className="brand-mark car-brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 32" role="img" focusable="false">
        <path d="M5 21.5 7.8 15c.6-1.4 1.8-2.3 3.3-2.6l4.2-.8 4.1-5.2c.8-1 1.9-1.5 3.2-1.5h8.1c1.5 0 2.8.7 3.7 1.9l3.5 4.7 4.4 1.1c1.7.4 2.9 1.9 2.9 3.7v5.2H5Z" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round"/>
        <path d="m15.2 11.6 4-5.1c.7-.9 1.8-1.4 2.9-1.4h8.1c1.3 0 2.5.6 3.3 1.7l3.5 4.8M7.4 16.2h33.1" fill="none" stroke="#8bb9f1" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.5 22v1.2m23-1.2v1.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="13.2" cy="22.5" r="3.2" fill="#0b1420" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="35.2" cy="22.5" r="3.2" fill="#0b1420" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    </span>
  )
}

function getTabFromHash(): Tab {
  const section = window.location.hash.slice(1)
  return section === 'studio' || section === 'testnet' ? section : 'overview'
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [tab, setTab] = useState<Tab>(getTabFromHash)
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
          <button type="button" role="tab" aria-selected={tab === 'studio'} className={tab === 'studio' ? 'is-active studio-tab' : 'studio-tab'} onClick={() => selectTab('studio')}><svg className="studio-tab-car" viewBox="0 0 56 32" aria-hidden="true"><path d="M4 22c1-3 3-5 6-5h3l4-6c2-3 5-4 9-4h8c4 0 7 2 9 5l3 5h3c3 0 5 2 6 5v3H4z" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round"/><path d="m17 17 4-6c1-2 3-3 6-3h7c3 0 5 1 7 4l3 5M5 22h46M10 18l-3-3m42 3 3-3" fill="none" stroke="#8bb9f1" strokeWidth="1.45" strokeLinecap="round"/><path d="M18 8h4m12 0h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><circle cx="15" cy="25" r="4" fill="#0b1420" stroke="currentColor" strokeWidth="1.7"/><circle cx="43" cy="25" r="4" fill="#0b1420" stroke="currentColor" strokeWidth="1.7"/><circle cx="15" cy="25" r="1.2" fill="#8bb9f1"/><circle cx="43" cy="25" r="1.2" fill="#8bb9f1"/></svg><span>{t.studio}</span></button>
          <button type="button" role="tab" aria-selected={tab === 'testnet'} className={tab === 'testnet' ? 'is-active' : ''} onClick={() => selectTab('testnet')}>{t.testnet}</button>
        </nav>
        <button className="language-switch" onClick={() => setLanguage(language === 'en' ? 'tr' : 'en')} aria-label={t.languageLabel}>
          {language === 'en' ? 'TR' : 'EN'}
        </button>
      </header>

      <main id="top" className="classic-main">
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
              <div className="classic-hero-art eos-inspired-art" aria-hidden="true">
                <div className="eos-atmosphere"></div>
                <div className="eos-emblem-disc">
                  <svg className="classic-monogram-mark eos-mavrion-mark" viewBox="0 0 180 180" focusable="false">
                    <defs>
                      <linearGradient id="mavrionCrystal" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#ffffff"/>
                        <stop offset="55%" stopColor="#d8e7f5"/>
                        <stop offset="100%" stopColor="#8faac4"/>
                      </linearGradient>
                    </defs>
                    <g fill="none" stroke="url(#mavrionCrystal)" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M90 12 145 49 132 127 90 158 48 127 35 49Z"/>
                      <path d="M90 12V158M35 49 90 83 145 49M48 127 90 83 132 127"/>
                      <path d="M35 49 68 127 90 83 112 127 145 49"/>
                      <path d="M68 127 90 158 112 127"/>
                    </g>
                  </svg>
                </div>
                <div className="eos-network-field">
                  <svg viewBox="0 0 900 230" preserveAspectRatio="xMidYMid slice" focusable="false">
                    <g className="network-lines" fill="none" stroke="#a9d7f5" strokeWidth="1.2">
                      <path d="M0 90 90 48 180 86 270 35 360 78 450 24 540 80 630 35 720 82 810 42 900 78"/>
                      <path d="M0 150 90 95 180 145 270 86 360 138 450 72 540 138 630 88 720 143 810 94 900 142"/>
                      <path d="M0 205 90 150 180 205 270 145 360 202 450 130 540 205 630 148 720 204 810 150 900 205"/>
                      <path d="M90 48 90 95 90 150M180 86 180 145 180 205M270 35 270 86 270 145M360 78 360 138 360 202M450 24 450 72 450 130M540 80 540 138 540 205M630 35 630 88 630 148M720 82 720 143 720 204M810 42 810 94 810 150"/>
                    </g>
                    <g className="network-points" fill="#e5f6ff">
                      <circle cx="90" cy="48" r="3"/><circle cx="180" cy="86" r="2.5"/><circle cx="270" cy="35" r="3"/>
                      <circle cx="360" cy="78" r="2.5"/><circle cx="450" cy="24" r="3.5"/><circle cx="540" cy="80" r="2.5"/>
                      <circle cx="630" cy="35" r="3"/><circle cx="720" cy="82" r="2.5"/><circle cx="810" cy="42" r="3"/>
                      <circle cx="90" cy="150" r="2.5"/><circle cx="180" cy="205" r="2.5"/><circle cx="270" cy="145" r="2.5"/>
                      <circle cx="360" cy="202" r="2.5"/><circle cx="450" cy="130" r="3"/><circle cx="540" cy="205" r="2.5"/>
                      <circle cx="630" cy="148" r="2.5"/><circle cx="720" cy="204" r="2.5"/><circle cx="810" cy="150" r="2.5"/>
                    </g>
                  </svg>
                </div>
                <div className="eos-identity-caption">
                  <strong>MAVRION CLASSIC</strong>
                  <span>HERITAGE <i>·</i> TECHNOLOGY <i>·</i> NETWORK</span>
                </div>
              </div>         </div>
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

        {tab === 'testnet' && (
          <section className="classic-workspace section-wrap" role="tabpanel">
            <button className="classic-back" type="button" onClick={() => selectTab('overview')}>← {t.back}</button>
            <div className="classic-testnet-intro"><p className="eyebrow">{t.testnet}</p><h1>{t.testnetTitle}</h1><p>{t.testnetIntro}</p></div>
            <Suspense fallback={<p className="tool-loading">Loading…</p>}>
              <TestnetMintPanel language={language} />
            </Suspense>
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

export default App
