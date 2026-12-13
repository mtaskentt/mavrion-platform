import { useEffect, useMemo, useState } from 'react'
import type { LocalEcosystemDraft, LocalCollectibleDraft } from '../types/domain'

type Language = 'en' | 'tr'
type Listing = { id: string; draftId: string; price: number; currency: 'USD' | 'EUR' | 'TRY'; createdAt: string }
const DRAFTS_KEY = 'mavrion-classic-ecosystem-drafts-v1'
const LISTINGS_KEY = 'mavrion-classic-marketplace-listings-v1'

const copy = {
  tr: {
    eyebrow:'MAVRION CLASSIC MARKETPLACE', title:'Koleksiyonları keşfet.', intro:'Üreticilerin dijital otomobil mirası eserlerini keşfet. Kendi eserini satış ilanı taslağına hazırla.',
    demo:'PROTOTİP · YEREL İLAN TASLAKLARI', explore:'Koleksiyonları keşfet', create:'İlan taslağı oluştur', noItems:'Henüz Stüdyo’da kaydedilmiş eser yok. Önce bir dijital koleksiyon oluştur.',
    goStudio:'Stüdyo’ya git', artwork:'Eser', creator:'Üretici', collection:'Koleksiyon', price:'Talep edilen fiyat', currency:'Para birimi', createListing:'İlan taslağını kaydet', listed:'İlan taslağı bu cihazda kaydedildi.', remove:'İlan taslağını kaldır',
    buy:'Satın alma bilgisi', buyInfo:'Bu eser henüz gerçek satışta değil. Ödeme, transfer veya NFT sahipliği değişimi yapılmadı. Gerçek pazar işlemleri için cüzdan, ödeme ve blockchain listeleme altyapısı henüz bağlanmadı.',
    listings:'Pazar ilanları', empty:'Henüz ilan yok. Stüdyo’da oluşturduğun eserleri burada satış ilanı taslağına dönüştürebilirsin.',
    status:'YEREL TASLAK · HERKESE AÇIK DEĞİL', note:'Şeffaflık: Bu sürümde ilanlar yalnızca bu cihazın tarayıcısında saklanır. Başka kullanıcılara yayımlanmaz; satın alma, ödeme veya mülkiyet devri gerçekleşmez. Gerçek NFT basımı için Test Ağı bölümünü kullan.',
    notMinted:'NFT basılmadı', rights:'Hak incelemesi yapılmadı', select:'Eser seç', back:'Pazar yerine dön'
  },
  en: {
    eyebrow:'MAVRION CLASSIC MARKETPLACE', title:'Discover collections.', intro:'Explore digital automotive heritage works and prepare your own artwork as a listing draft.',
    demo:'PROTOTYPE · LOCAL LISTING DRAFTS', explore:'Explore collections', create:'Create listing draft', noItems:'No saved artwork in Studio yet. Create a digital collectible first.',
    goStudio:'Go to Studio', artwork:'Artwork', creator:'Creator', collection:'Collection', price:'Asking price', currency:'Currency', createListing:'Save listing draft', listed:'Listing draft saved on this device.', remove:'Remove listing draft',
    buy:'Purchase information', buyInfo:'This artwork is not available for real purchase yet. No payment, transfer or NFT ownership change has taken place. Wallet, payment and on-chain marketplace infrastructure are not connected yet.',
    listings:'Marketplace listings', empty:'No listings yet. Turn artwork created in Studio into listing drafts here.',
    status:'LOCAL DRAFT · NOT PUBLIC', note:'Transparency: listings in this version are stored only in this browser on this device. They are not published to other users; no purchase, payment or ownership transfer occurs. Use Testnet for real test NFT minting.',
    notMinted:'NFT not minted', rights:'Rights review pending', select:'Select artwork', back:'Back to marketplace'
  }
} as const

function readDrafts(): LocalEcosystemDraft[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(DRAFTS_KEY) || '[]')
    return Array.isArray(value) ? value.filter((item): item is LocalEcosystemDraft => !!item && typeof item === 'object' && (item as LocalEcosystemDraft).recordType !== undefined) : []
  } catch { return [] }
}
function readListings(): Listing[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]')
    return Array.isArray(value) ? value.filter((item): item is Listing => !!item && typeof item === 'object' && typeof (item as Listing).id === 'string' && typeof (item as Listing).draftId === 'string' && Number.isFinite((item as Listing).price) && ['USD','EUR','TRY'].includes((item as Listing).currency)) : []
  } catch { return [] }
}
function makeId() { return typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : 'listing-' + Date.now().toString(36) }

export function Marketplace({ language, onOpenStudio, onOpenTestnet }: { language: Language; onOpenStudio: () => void; onOpenTestnet: () => void }) {
  const t = copy[language]
  const [drafts] = useState<LocalEcosystemDraft[]>(readDrafts)
  const [listings, setListings] = useState<Listing[]>(readListings)
  const [selectedId, setSelectedId] = useState('')
  const [price, setPrice] = useState('')
  const [currency, setCurrency] = useState<Listing['currency']>('USD')
  const [notice, setNotice] = useState('')
  const [purchaseInfo, setPurchaseInfo] = useState(false)
  const collectibles = useMemo(() => drafts.filter((item): item is LocalCollectibleDraft => item.recordType === 'digital_collectible'), [drafts])
  const listedIds = new Set(listings.map(item => item.draftId))
  const available = collectibles.filter(item => !listedIds.has(item.id))
  const listingItems = listings.map(listing => ({ listing, artwork: collectibles.find(item => item.id === listing.draftId) })).filter((item): item is { listing: Listing; artwork: LocalCollectibleDraft } => !!item.artwork)

  useEffect(() => { try { localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings)) } catch { setNotice(t.note) } }, [listings, t.note])

  function addListing(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const amount = Number(price)
    if (!selectedId || !Number.isFinite(amount) || amount <= 0) return
    setListings(current => [{ id: makeId(), draftId: selectedId, price: amount, currency, createdAt: new Date().toISOString() }, ...current])
    setSelectedId(''); setPrice(''); setNotice(t.listed)
  }
  function removeListing(id: string) { setListings(current => current.filter(item => item.id !== id)) }

  return <section className="marketplace-page" aria-labelledby="marketplace-title">
    <header className="marketplace-heading">
      <p className="eyebrow">{t.eyebrow}</p><h1 id="marketplace-title">{t.title}</h1><p>{t.intro}</p>
      <span className="marketplace-prototype-label">{t.demo}</span>
    </header>
    <div className="marketplace-actions">
      <button type="button" className="button button-primary" onClick={onOpenStudio}>{t.goStudio}</button>
      <button type="button" className="button button-quiet" onClick={onOpenTestnet}>Testnet NFT</button>
    </div>
    <section className="marketplace-section">
      <div className="marketplace-section-heading"><div><p className="eyebrow">{t.create}</p><h2>{t.create}</h2></div></div>
      {!available.length ? <p className="marketplace-empty">{collectibles.length ? t.listed : t.noItems}</p> : <form className="marketplace-listing-form" onSubmit={addListing}>
        <label>{t.select}<select required value={selectedId} onChange={event => setSelectedId(event.target.value)}><option value="">{t.select}</option>{available.map(item => <option key={item.id} value={item.id}>{item.collectionName || item.title} — {item.title}</option>)}</select></label>
        <label>{t.price}<input required type="number" min="0.01" step="0.01" value={price} onChange={event => setPrice(event.target.value)} placeholder="100"/></label>
        <label>{t.currency}<select value={currency} onChange={event => setCurrency(event.target.value as Listing['currency'])}><option value="USD">USD</option><option value="EUR">EUR</option><option value="TRY">TRY</option></select></label>
        <button className="button button-primary" type="submit">{t.createListing}</button>
      </form>}
      {notice && <p className="marketplace-notice" role="status">{notice}</p>}
    </section>
    <section className="marketplace-section">
      <div className="marketplace-section-heading"><div><p className="eyebrow">{t.explore}</p><h2>{t.listings}</h2></div><span>{listingItems.length}</span></div>
      {!listingItems.length ? <p className="marketplace-empty">{t.empty}</p> : <div className="marketplace-grid">
        {listingItems.map(({ listing, artwork }) => <article className="marketplace-card" key={listing.id}>
          {artwork.artworkDataUrl ? <img src={artwork.artworkDataUrl} alt={artwork.title}/> : <div className="marketplace-art-placeholder">M</div>}
          <div className="marketplace-card-copy"><span className="marketplace-card-status">{t.status}</span><h3>{artwork.title}</h3><p>{artwork.collectionName || artwork.title}</p><dl><div><dt>{t.creator}</dt><dd>{artwork.creatorAlias}</dd></div><div><dt>{t.price}</dt><dd>{listing.price.toLocaleString(language === 'tr' ? 'tr-TR' : 'en-US', { maximumFractionDigits: 2 })} {listing.currency}</dd></div><div><dt>{t.rights}</dt><dd>{t.notMinted}</dd></div></dl>
          <div className="marketplace-card-actions"><button type="button" className="button button-quiet" onClick={() => setPurchaseInfo(true)}>{t.buy}</button><button type="button" className="marketplace-remove" onClick={() => removeListing(listing.id)}>{t.remove}</button></div></div>
        </article>)}
      </div>}
    </section>
    {purchaseInfo && <div className="marketplace-modal-backdrop" role="presentation" onClick={() => setPurchaseInfo(false)}><section className="marketplace-modal" role="dialog" aria-modal="true" aria-labelledby="marketplace-modal-title" onClick={event => event.stopPropagation()}><h2 id="marketplace-modal-title">{t.buy}</h2><p>{t.buyInfo}</p><button className="button button-primary" type="button" onClick={() => setPurchaseInfo(false)}>OK</button></section></div>}
    <aside className="marketplace-transparency"><strong>{t.status}</strong><p>{t.note}</p></aside>
  </section>
}
