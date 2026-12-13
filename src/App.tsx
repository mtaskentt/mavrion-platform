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
              <div className="classic-hero-art" aria-hidden="true">
                <svg className="classic-energy-field" viewBox="0 0 520 360" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <radialGradient id="energyCore"><stop offset="0%" stopColor="#4f9fff" stopOpacity=".34"/><stop offset="100%" stopColor="#4f9fff" stopOpacity="0"/></radialGradient>
                    <filter id="energyBlur"><feGaussianBlur stdDeviation="5"/></filter>
                  </defs>
                  <ellipse cx="260" cy="166" rx="185" ry="118" fill="none" stroke="#4d91ff" strokeOpacity=".24" strokeWidth="1.2" transform="rotate(-17 260 166)"/>
                  <ellipse cx="260" cy="166" rx="150" ry="94" fill="none" stroke="#9bcaff" strokeOpacity=".16" strokeWidth="1" transform="rotate(24 260 166)"/>
                  <ellipse cx="260" cy="150" rx="160" ry="115" fill="url(#energyCore)" filter="url(#energyBlur)"/>
                  <g fill="none" stroke="#72b8ff" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M96 103l22-17-5 25 20-13-12 34" strokeWidth="2.5" opacity=".85"/>
                    <path d="M414 86l-18 24 18-2-15 27" strokeWidth="2.3" opacity=".8"/>
                    <path d="M145 246l15-17-2 19 17-9" strokeWidth="1.7" opacity=".55"/>
                    <path d="M365 239l-14-16 3 19-16-8" strokeWidth="1.7" opacity=".55"/>
                  </g>
                  <g fill="#b9dcff">
                    <circle cx="111" cy="177" r="2.2"/><circle cx="403" cy="176" r="2"/>
                    <circle cx="163" cy="66" r="1.5"/><circle cx="353" cy="62" r="1.7"/>
                    <circle cx="193" cy="273" r="1.4"/><circle cx="331" cy="274" r="1.5"/>
                  </g>
                </svg>
                <svg className="classic-monogram-mark" viewBox="0 0 520 360" role="img" focusable="false">
                  <defs>
                    <linearGradient id="mMetalFace" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ffffff"/><stop offset="16%" stopColor="#b9d8f4"/><stop offset="31%" stopColor="#f8fdff"/><stop offset="48%" stopColor="#647f9f"/><stop offset="63%" stopColor="#e9f6ff"/><stop offset="82%" stopColor="#8da9c7"/><stop offset="100%" stopColor="#f5fbff"/>
                    </linearGradient>
                    <linearGradient id="mMetalSide" x1="0" y1="0" x2="0.9" y2="1">
                      <stop offset="0%" stopColor="#162a42"/><stop offset="42%" stopColor="#6e91b6"/><stop offset="100%" stopColor="#07111e"/>
                    </linearGradient>
                    <linearGradient id="mNeon" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#e4fbff"/><stop offset="35%" stopColor="#4ddcff"/><stop offset="70%" stopColor="#168bff"/><stop offset="100%" stopColor="#a7eaff"/>
                    </linearGradient>
                    <filter id="mNeonGlow" x="-70%" y="-70%" width="240%" height="240%">
                      <feGaussianBlur stdDeviation="8" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                    <filter id="mDrop" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="9" result="shadow"/><feOffset dy="13" dx="8"/><feComponentTransfer><feFuncA type="linear" slope=".7"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
                    </filter>
                  </defs>
                  <g className="m-circuit-lines" fill="none" stroke="#258bd0" strokeWidth="2" opacity=".42">
                    <path d="M22 92H112L142 122M20 268H105L139 234M498 84H414L385 113M500 270H414L382 237"/>
                    <path d="M70 48H132L158 74M450 48H388L362 74M72 315H137L160 290M448 315H383L360 290"/>
                    <path d="M22 92l-10-8m10 8l-10 8M498 84l10-8m-10 8l10 8"/>
                    <path d="M22 268l-10-8m10 8l-10 8M498 270l10-8m-10 8l10 8"/>
                  </g>
                  <g fill="#74dfff" opacity=".8">
                    <circle cx="112" cy="92" r="4"/><circle cx="105" cy="268" r="4"/><circle cx="414" cy="84" r="4"/><circle cx="414" cy="270" r="4"/>
                  </g>
                  <g fill="none" stroke="#36bfff" strokeWidth="4" opacity=".8" filter="url(#mNeonGlow)">
                    <path d="M119 55l-24 55 25-7-14 40 52-66-27 7 18-29"/>
                    <path d="M401 54l-20 43 23-5-13 31 42-51-23 5 14-23"/>
                  </g>
                  <path d="M125 279V91Q125 73 143 73H177L260 178L343 73H377Q395 73 395 91V279H337V160L279 234Q260 258 241 234L183 160V279Z" transform="translate(10 14)" fill="#020811" stroke="#102b47" strokeWidth="12" strokeLinejoin="round" filter="url(#mDrop)"/>
                  <path d="M125 279V91Q125 73 143 73H177L260 178L343 73H377Q395 73 395 91V279H337V160L279 234Q260 258 241 234L183 160V279Z" fill="url(#mMetalSide)" stroke="url(#mNeon)" strokeWidth="9" strokeLinejoin="round"/>
                  <path d="M133 270V96Q133 82 147 82H172L260 194L348 82H373Q387 82 387 96V270H346V137L273 226Q260 242 247 226L174 137V270Z" fill="url(#mMetalFace)" stroke="#d8f4ff" strokeWidth="2.5" strokeLinejoin="round"/>
                  <path d="M139 96Q139 89 149 89H168L260 207L352 89H371Q380 89 380 98" fill="none" stroke="#ffffff" strokeWidth="5" opacity=".95" strokeLinecap="round"/>
                  <path d="M143 263V151L174 191V263M377 263V151L346 191V263" fill="none" stroke="#3baeff" strokeWidth="5" opacity=".88" filter="url(#mNeonGlow)"/>
                  <path d="M260 208l-18 27m18-27l18 27" fill="none" stroke="#eafaff" strokeWidth="3" opacity=".9"/>
                  <path d="M126 279H181M339 279H394" stroke="#d9f5ff" strokeWidth="3" opacity=".8"/>
                </svg>
                <div className="classic-ecosystem-label">
                  <strong>{language === 'tr' ? 'Üç teknoloji, tek ekosistem.' : 'Three technologies. One ecosystem.'}</strong>
                  <span>WEB3 <i>·</i> NFT <i>·</i> RWA</span>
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
