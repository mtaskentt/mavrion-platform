import { lazy, Suspense, useState } from 'react'
import { demoCollections, demoVehicle } from './data/demo'
import type { EvidenceStatus, HistoryEventKind } from './types/domain'
import { DiscoveryGarage } from './components/DiscoveryGarage'
import { ConditionRecordDraft } from './components/ConditionRecordDraft'
import { CollectorProfileDraft } from './components/CollectorProfileDraft'
import { EcosystemStudio } from './components/EcosystemStudio'

type Language = 'en' | 'tr'

const TestnetMintPanel = lazy(() => import('./components/TestnetMintPanel').then(module => ({ default: module.TestnetMintPanel })))

const copy = {
  en: {
    eyebrow: 'A MAVRION NETWORK EXPERIENCE',
    headline: 'A living archive for automotive icons.',
    intro: 'Discover exceptional classics, preserve their provenance and collect original digital art.',
    explore: 'Explore the collection',
    passport: 'Explore a vehicle passport',
    featured: 'FEATURED VEHICLE',
    demo: 'DEMONSTRATION RECORD',
    vehicle: demoVehicle.title,
    vehicleText: demoVehicle.description,
    passportTitle: 'A story worth preserving.',
    passportText: 'Explore a vehicle profile designed to bring its history, documents and expert reviews together. Every claim will show its evidence and verification status.',
    status: 'Verification status',
    owner: 'Owner supplied',
    evidence: 'Evidence timeline',
    evidenceText: 'Each item shows who submitted it, when it was added and whether it has been reviewed.',
    submitted: 'Submitted · not verified',
    rightsNotice: 'Rights matter: collections must use original or properly licensed artwork. Owning an NFT does not automatically transfer copyright or ownership of a physical vehicle.',
    collectionDetails: 'COLLECTION DETAILS',
    creatorLabel: 'Creator',
    rightsLabel: 'Rights status',
    stageLabel: 'Availability',
    artworkLabel: 'Artwork',
    artworkPlanned: 'Planned; artwork not yet created.',
    artworkNotCreated: 'Not created yet.',
    editionLabel: 'Edition policy',
    editionUndefined: 'Not defined',
    chainLabel: 'Blockchain status',
    chainNotMinted: 'Not minted',
    saleLabel: 'Sale status',
    saleNo: 'Not for sale',
    originalPlanned: 'Original artwork planned; not yet created or cleared.',
    licenseRequired: 'Creator and written licence required before publication.',
    conceptOnly: 'Concept only · not for sale',
    submittedBy: 'Submitted by',
    sampleNote: 'Illustrative sample only. No real document has been submitted or independently reviewed.',
    claimLabel: 'Sample claim',
    identityTitle: 'Vehicle identity',
    makeModel: 'Make / model',
    maskedRef: 'Chassis / VIN reference',
    regionLabel: 'Region',
    privacyLabel: 'Privacy by design',
    expertTitle: 'Expert review',
    notReviewed: 'Not reviewed',
    historyTitle: 'Vehicle history timeline',
    historyText: 'Events are shown with their source and evidence status. A timeline entry is not proof unless independently checked.',
    noEvidence: 'No evidence attached',
    historyKind: 'Record type',
    conditionTitle: 'Vehicle condition & restoration areas',
    conditionIntro: 'A complete classic-car record covers appearance, structure and cabin as well as mechanical condition.',
    conditionStatus: 'No evidence supplied in this demo',
    conditionBodywork: 'Bodywork & structure',
    conditionBodyworkText: 'Panels, rust, corrosion, dents, welding, structural repairs and replaced sections.',
    conditionPaint: 'Paint & finish',
    conditionPaintText: 'Original colour (if evidenced), repainting, colour changes, paint type, finish and paint-thickness readings.',
    conditionDesign: 'Design & exterior details',
    conditionDesignText: 'Body lines, trim, lights, glass, bumpers, wheels and period-correct or modified details.',
    conditionMechanical: 'Engine & mechanics',
    conditionMechanicalText: 'Engine, gearbox, brakes, suspension, steering, cooling and drivetrain records.',
    conditionInterior: 'Interior & cabin',
    conditionInteriorText: 'Seats, upholstery, dashboard, instruments, carpets, headliner and interior originality.',
    conditionPhotoLabel: 'Photo record',
    conditionPhotoText: 'Before / during / after photos can be attached when supplied.',
    conditionEvidenceLabel: 'Supporting evidence',
    conditionEvidenceText: 'Workshop invoices, parts records, inspection reports and dated photographs.',

    collections: 'DIGITAL COLLECTIBLES',
    collectionTitle: 'Collect the stories. Celebrate the design.',
    collectionText: 'Discover original digital art and licensed creator collections inspired by automotive culture.',
    original: 'MAVRION ORIGINALS',
    creators: 'CREATOR MARKET',
    originalText: 'Original collections created for MAVRION, with rights and provenance documented.',
    creatorsText: 'A future home for independent artists and automotive designers.',
    trust: 'BUILT ON TRUST',
    trustTitle: 'Evidence first. Transparency always.',
    trustText: 'A blockchain record can help make a record tamper-evident. It cannot prove that an off-chain claim is true. MAVRION keeps evidence, review and verification status visible as separate things.',
    network: 'Part of MAVRION NETWORK',
    footer: 'An evolving product concept. Demonstration content only — no live vehicle ownership, NFT sale or investment offer.',
    menu: 'Menu',
    homeLabel: 'MAVRION NETWORK home',
    navPassport: 'Vehicle passport',
    navCollectibles: 'Collectibles',
    navCollectors: 'Collectors',
    navStudio: 'Studio',
    navTestnet: 'Testnet mint',
    navTrust: 'Our principles',
    languageLabel: 'Change language',
  },
  tr: {
    eyebrow: 'MAVRION NETWORK DENEYİMİ',
    headline: 'Klasik otomobillerin dijital hafızası.',
    intro: 'Özel klasik otomobilleri keşfet, geçmişlerini koru ve özgün dijital eserleri koleksiyonuna kat.',
    explore: 'Koleksiyonu keşfet',
    passport: 'Araç pasaportunu incele',
    featured: 'ÖNE ÇIKAN ARAÇ',
    demo: 'ÖRNEK KAYIT',
    vehicle: demoVehicle.title,
    vehicleText: 'MAVRION CLASSIC araç pasaportu deneyimini göstermek için hazırlanmış örnek bir klasik araç profili.',
    passportTitle: 'Korunmaya değer bir hikâye.',
    passportText: 'Araç geçmişini, belgeleri ve uzman incelemelerini bir araya getiren profil yapısını keşfet. Her iddianın kanıtı ve doğrulama durumu ayrı gösterilecek.',
    status: 'Doğrulama durumu',
    owner: 'Araç sahibi beyanı',
    evidence: 'Kanıt geçmişi',
    evidenceText: 'Her kayıt; kimin gönderdiğini, ne zaman eklendiğini ve incelenip incelenmediğini gösterir.',
    submitted: 'Gönderildi · doğrulanmadı',
    rightsNotice: 'Telif hakları önemlidir: koleksiyonlarda özgün veya usulüne uygun lisanslanmış eserler kullanılmalıdır. NFT sahibi olmak, telif hakkını veya gerçek aracın mülkiyetini kendiliğinden devretmez.',
    collectionDetails: 'KOLEKSİYON DETAYLARI',
    creatorLabel: 'Üretici',
    rightsLabel: 'Hak durumu',
    stageLabel: 'Yayın durumu',
    artworkLabel: 'Eser durumu',
    artworkPlanned: 'Planlandı; eser henüz oluşturulmadı.',
    artworkNotCreated: 'Henüz oluşturulmadı.',
    editionLabel: 'Baskı / edisyon politikası',
    editionUndefined: 'Henüz belirlenmedi',
    chainLabel: 'Blockchain durumu',
    chainNotMinted: 'Henüz mint edilmedi',
    saleLabel: 'Satış durumu',
    saleNo: 'Satışta değil',
    originalPlanned: 'Özgün eser planlanıyor; henüz oluşturulmadı veya hakları temizlenmedi.',
    licenseRequired: 'Yayın öncesinde üretici ve yazılı lisans gereklidir.',
    conceptOnly: 'Yalnızca konsept · satışta değil',
    submittedBy: 'Gönderen',
    sampleNote: 'Yalnızca örnek gösterimdir. Gerçek belge gönderilmemiş veya bağımsız olarak incelenmemiştir.',
    claimLabel: 'Örnek iddia',
    identityTitle: 'Araç kimliği',
    makeModel: 'Marka / model',
    maskedRef: 'Şasi / VIN referansı',
    regionLabel: 'Bölge',
    privacyLabel: 'Gizlilik yaklaşımı',
    expertTitle: 'Uzman incelemesi',
    notReviewed: 'İncelenmedi',
    historyTitle: 'Araç geçmişi zaman çizelgesi',
    historyText: 'Motor-mekanik, kaporta, boya, tasarım ve restorasyon kayıtları kaynakları ve kanıt durumlarıyla gösterilir. Bağımsız kontrol edilmedikçe tek başına kanıt sayılmaz.',
    noEvidence: 'Ekli kanıt yok',
    historyKind: 'Kayıt türü',
    conditionTitle: 'Araç durumu ve restorasyon alanları',
    conditionIntro: 'Eksiksiz bir klasik otomobil kaydı; mekanik durumun yanında görünümü, gövdeyi ve iç mekânı da kapsar.',
    conditionStatus: 'Bu örnekte henüz kanıt sunulmadı',
    conditionBodywork: 'Kaporta ve gövde',
    conditionBodyworkText: 'Paneller, pas, korozyon, göçük, kaynak, yapısal onarım ve değişen parçalar.',
    conditionPaint: 'Boya ve yüzey',
    conditionPaintText: 'Kanıtlanabiliyorsa fabrika rengi, yeniden boya, renk değişimi, boya türü, yüzey durumu ve boya kalınlığı ölçümleri.',
    conditionDesign: 'Tasarım ve dış detaylar',
    conditionDesignText: 'Gövde çizgileri, çıtalar, farlar, camlar, tamponlar, jantlar ve döneme uygun veya değiştirilmiş detaylar.',
    conditionMechanical: 'Motor ve mekanik',
    conditionMechanicalText: 'Motor, şanzıman, fren, süspansiyon, direksiyon, soğutma ve aktarma organları kayıtları.',
    conditionInterior: 'İç mekân ve döşeme',
    conditionInteriorText: 'Koltuklar, döşeme, gösterge paneli, göstergeler, halı, tavan döşemesi ve iç mekân orijinalliği.',
    conditionPhotoLabel: 'Fotoğraf kaydı',
    conditionPhotoText: 'Varsa işlem öncesi / sırası / sonrası fotoğraflar eklenebilir.',
    conditionEvidenceLabel: 'Destekleyici kanıt',
    conditionEvidenceText: 'Servis faturaları, parça kayıtları, ekspertiz raporları ve tarihli fotoğraflar.',

    collections: 'DİJİTAL KOLEKSİYONLAR',
    collectionTitle: 'Hikâyeleri topla. Tasarımı yaşat.',
    collectionText: 'Otomotiv kültüründen ilham alan özgün dijital sanatları ve lisanslı üretici koleksiyonlarını keşfet.',
    original: 'MAVRION ORIGINALS',
    creators: 'CREATOR MARKET',
    originalText: 'Hakları ve kökeni belgelenmiş, MAVRION için oluşturulan özgün koleksiyonlar.',
    creatorsText: 'Bağımsız sanatçılar ve otomotiv tasarımcıları için gelecekte açılacak alan.',
    trust: 'GÜVEN ÜZERİNE KURULU',
    trustTitle: 'Önce kanıt. Her zaman şeffaflık.',
    trustText: 'Blockchain kaydı, verilerin sonradan değiştirilmesini fark etmeye yardımcı olabilir; zincir dışındaki bir iddianın doğru olduğunu tek başına kanıtlamaz. MAVRION kanıtı, incelemeyi ve doğrulama durumunu ayrı ayrı gösterir.',
    network: 'MAVRION NETWORK çatısı altında',
    footer: 'Geliştirme aşamasındaki ürün konsepti. Yalnızca örnek içerik — gerçek araç sahipliği, NFT satışı veya yatırım teklifi değildir.',
    menu: 'Menü',
    homeLabel: 'MAVRION NETWORK ana sayfa',
    navPassport: 'Araç pasaportu',
    navCollectibles: 'Koleksiyonlar',
    navCollectors: 'Koleksiyonerler',
    navStudio: 'Stüdyo',
    navTestnet: 'Test ağı mint',
    navTrust: 'İlkelerimiz',
    languageLabel: 'Dili değiştir',
  },
 } satisfies Record<Language, Record<string, string>>

const historyKindCopy: Record<Language, Record<HistoryEventKind, string>> = {
  en: { identity: 'Identity', restoration: 'Restoration', bodywork: 'Bodywork', paint: 'Paintwork', design: 'Design', maintenance: 'Maintenance', ownership: 'Ownership', exhibition: 'Exhibition' },
  tr: { identity: 'Kimlik', restoration: 'Restorasyon', bodywork: 'Kaporta', paint: 'Boya', design: 'Tasarım', maintenance: 'Bakım', ownership: 'Sahiplik', exhibition: 'Sergi' },
}

const evidenceStatusCopy: Record<Language, Record<EvidenceStatus, string>> = {
  en: {
    submitted: 'Submitted · not verified',
    under_review: 'Under review',
    accepted: 'Accepted after review',
    rejected: 'Rejected',
  },
  tr: {
    submitted: 'Gönderildi · doğrulanmadı',
    under_review: 'İncelemede',
    accepted: 'İnceleme sonrası kabul edildi',
    rejected: 'Reddedildi',
  },
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [showTestnetTools, setShowTestnetTools] = useState(false)
  const t = copy[language]
  const evidenceStatusLabel = evidenceStatusCopy[language]
  const historyKindLabel = historyKindCopy[language]

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label={t.homeLabel}>
          <span className="brand-mark">M</span>
          <span className="brand-copy"><strong>MAVRION</strong><small>NETWORK</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#collectibles">{t.navCollectibles}</a>
          <a href="#passport">{t.navPassport}</a>
          <a href="#studio">{t.navStudio}</a>
        </nav>
        <button className="language-switch" onClick={() => setLanguage(language === 'en' ? 'tr' : 'en')} aria-label={t.languageLabel}>
          {language === 'en' ? 'TR' : 'EN'}
        </button>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.headline}</h1>
            <p className="lead">{t.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#collectibles">{t.explore}</a>
              <a className="button button-quiet" href="#passport">{t.passport}</a>
            </div>
            <p className="parent-brand">{t.network}</p>
          </div>
          <div className="hero-art" aria-label="Abstract silver classic-car inspired line artwork">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="car-shape"><span /><i /><b /></div>
            <div className="art-caption">HERITAGE · DESIGN · PROVENANCE</div>
          </div>
        </section>

        <section className="feature section-wrap" id="passport">
          <div className="section-heading">
            <p className="eyebrow">{t.featured}</p>
            <span className="demo-label">{t.demo}</span>
          </div>
          <div className="vehicle-card">
            <div className="vehicle-visual">
              <div className="vehicle-glow" />
              <div className="vehicle-silhouette"><span /><i /><b /></div>
              <span className="visual-year">{demoVehicle.year}</span>
            </div>
            <div className="vehicle-info">
              <p className="eyebrow">{demoVehicle.recordLabel}</p>
              <h2>{t.vehicle}</h2>
              <p>{t.vehicleText}</p>
              <div className="status-row"><span>{t.status}</span><strong>{t.owner}</strong></div>
              <div className="evidence-box"><span className="evidence-dot" /><div><strong>{t.evidence}</strong><p>{t.evidenceText}</p></div></div>
              <details className="passport-details">
                <summary>{language === 'tr' ? 'Araç kayıtlarını görüntüle' : 'View vehicle records'}</summary>
              <section className="identity-panel" aria-labelledby="identity-heading">
                <h3 id="identity-heading">{t.identityTitle}</h3>
                <dl>
                  <div><dt>{t.makeModel}</dt><dd>{demoVehicle.identity.make} · {demoVehicle.identity.model} ({demoVehicle.identity.year})</dd></div>
                  <div><dt>{t.maskedRef}</dt><dd>{demoVehicle.identity.maskedReference}</dd></div>
                  <div><dt>{t.regionLabel}</dt><dd>{demoVehicle.identity.region}</dd></div>
                </dl>
                <p>{t.privacyLabel}: {demoVehicle.identity.privacyNote}</p>
              </section>
              <section className="condition-panel" aria-labelledby="condition-heading">
                <h3 id="condition-heading">{t.conditionTitle}</h3>
                <p>{t.conditionIntro}</p>
                <div className="condition-grid">
                  {([
                    ['bodywork', t.conditionBodywork, t.conditionBodyworkText],
                    ['paint', t.conditionPaint, t.conditionPaintText],
                    ['design', t.conditionDesign, t.conditionDesignText],
                    ['mechanical', t.conditionMechanical, t.conditionMechanicalText],
                    ['interior', t.conditionInterior, t.conditionInteriorText],
                  ] as const).map(([key, title, description]) => (
                    <article className="condition-card" key={key}>
                      <div className="condition-card-top"><strong>{title}</strong><span>{t.conditionStatus}</span></div>
                      <p>{description}</p>
                      <div className="condition-evidence-row">
                        <span>{t.conditionPhotoLabel}</span><small>{t.conditionPhotoText}</small>
                      </div>
                      <div className="condition-evidence-row">
                        <span>{t.conditionEvidenceLabel}</span><small>{t.conditionEvidenceText}</small>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
              <ConditionRecordDraft language={language} />
              <section className="expert-panel">
                <div><strong>{t.expertTitle}</strong><span>{t.notReviewed}</span></div>
              </section>
              <section className="history-panel">
                <h3>{t.historyTitle}</h3>
                <p>{t.historyText}</p>
                <div className="history-list">
                  {demoVehicle.history.map((event) => (
                    <article className="history-event" key={event.id}>
                      <div className="history-event-top"><span>{historyKindLabel[event.kind]}</span><time>{event.dateLabel}</time></div>
                      <strong>{event.title}</strong>
                      <p>{event.description}</p>
                      <small>{t.submittedBy}: {event.submittedBy} · {evidenceStatusLabel.submitted}</small>
                      <small>{event.evidenceIds.length ? event.evidenceIds.join(', ') : t.noEvidence}</small>
                    </article>
                  ))}
                </div>
              </section>
              <div className="passport-claims">
                <p className="eyebrow">{t.claimLabel}</p>
                {demoVehicle.claims.map((claim) => (
                  <div className="claim-row" key={claim.id}>
                    <span>{claim.label}</span><strong>{claim.value}</strong>
                  </div>
                ))}
              </div>
              <div className="evidence-list">
                {demoVehicle.evidence.map((item) => (
                  <article className="evidence-item" key={item.id}>
                    <div className="evidence-item-heading"><strong>{item.title}</strong><span>{evidenceStatusLabel[item.status]}</span></div>
                    <p>{t.submittedBy}: {item.submittedBy} · {item.submittedAt}</p>
                    <small>{language === 'en' ? item.note : t.sampleNote}</small>
                  </article>
                ))}
              </div>
              </details>
            </div>
          </div>
        </section>

        <section className="collectibles section-wrap" id="collectibles">
          <p className="eyebrow">{t.collections}</p>
          <h2>{t.collectionTitle}</h2>
          <p className="section-intro">{t.collectionText}</p>
          <p className="rights-notice">{t.rightsNotice}</p>
          <div className="collection-grid">
            {demoCollections.map((collection) => {
              const isOriginal = collection.kind === 'mavrion_originals'
              return (
                <article className={'collection-tile ' + (isOriginal ? 'tile-original' : 'tile-creator')} key={collection.id}>
                  <div className="tile-art"><span>{collection.artworkMark}</span><i>{collection.editionLabel}</i></div>
                  <p className="eyebrow">{isOriginal ? t.original : t.creators}</p>
                  <h3>{collection.title}</h3>
                  <p>{t[collection.descriptionKey]}</p>
                  <details className="collection-details">
                    <summary>{language === 'tr' ? 'Koleksiyon bilgileri' : 'Collection information'}</summary>
                    <dl>
                      <div><dt>{t.creatorLabel}</dt><dd>{collection.creator}</dd></div>
                      <div><dt>{t.rightsLabel}</dt><dd>{collection.rightsStatus === 'original_work_planned' ? t.originalPlanned : t.licenseRequired}</dd></div>
                      <div><dt>{t.stageLabel}</dt><dd>{t.conceptOnly}</dd></div>
                      <div><dt>{t.artworkLabel}</dt><dd>{collection.artworkStatus === 'planned' ? t.artworkPlanned : t.artworkNotCreated}</dd></div>
                      <div><dt>{t.editionLabel}</dt><dd>{t.editionUndefined}</dd></div>
                      <div><dt>{t.chainLabel}</dt><dd>{t.chainNotMinted}</dd></div>
                      <div><dt>{t.saleLabel}</dt><dd>{t.saleNo}</dd></div>
                    </dl>
                  </details>
                </article>
              )
            })}
          </div>
        </section>

        <DiscoveryGarage language={language} />
        <EcosystemStudio language={language} />
        <details className="technical-tools section-wrap" id="nft-testnet">
          <summary>{language === 'tr' ? 'Gelişmiş test ağı araçları' : 'Advanced testnet tools'}</summary>
          {showTestnetTools
            ? <Suspense fallback={<p className="tool-loading">Loading testnet tools…</p>}><TestnetMintPanel language={language} /></Suspense>
            : <button className="testnet-open-button" type="button" onClick={() => setShowTestnetTools(true)}>{language === 'tr' ? 'Araçları aç' : 'Open tools'}</button>}
        </details>

        <section className="trust-section section-wrap" id="trust">
          <p className="eyebrow">{t.trust}</p>
          <h2>{t.trustTitle}</h2>
          <p>{t.trustText}</p>
        </section>
      </main>

      <footer className="footer section-wrap">
        <div className="footer-brand"><span className="brand-mark">M</span><strong>MAVRION NETWORK</strong></div>
        <p>{t.footer}</p>
        <small>BEYOND EVERY NETWORK</small>
      </footer>
    </div>
  )
}

export default App