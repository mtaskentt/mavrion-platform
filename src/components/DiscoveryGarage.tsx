import { useEffect, useMemo, useState } from 'react'
import { demoCollections, demoVehicle } from '../data/demo'

type Filter = 'all' | 'originals' | 'creators' | 'favorites'
type Language = 'en' | 'tr'

interface DiscoveryGarageProps { language: Language }

const words = {
  en: {
    eyebrow: 'DISCOVER & COLLECT', title: 'Your classic-car world, in one place.',
    intro: 'Explore concept collections, save what inspires you and build a personal digital garage on this device.',
    search: 'Search collections or vehicles', all: 'All', originals: 'MAVRION Originals', creators: 'Creator Market', favorites: 'Favorites',
    save: 'Save', saved: 'Saved', remove: 'Remove from garage', collection: 'Collection', vehicle: 'Vehicle', garage: 'MY DIGITAL GARAGE',
    garageTitle: 'A space for your favorites.', garageEmpty: 'Your garage is empty. Save a vehicle or collection to see it here.',
    local: 'Favorites are stored only in this browser on this device. No account or cloud sync is active.',
    openVehicle: 'Open vehicle passport', linked: 'Related vehicle', noResults: 'No matching collections found.',
    concept: 'Concept · not for sale',
  },
  tr: {
    eyebrow: 'KEŞFET VE KOLEKSİYON OLUŞTUR', title: 'Klasik otomobil dünyan tek yerde.',
    intro: 'Konsept koleksiyonları keşfet, ilgini çekenleri kaydet ve bu cihazda kişisel dijital garajını oluştur.',
    search: 'Koleksiyon veya araç ara', all: 'Tümü', originals: 'MAVRION Originals', creators: 'Creator Market', favorites: 'Favoriler',
    save: 'Kaydet', saved: 'Kaydedildi', remove: 'Garajdan kaldır', collection: 'Koleksiyon', vehicle: 'Araç', garage: 'DİJİTAL GARAJIM',
    garageTitle: 'Favorilerin için özel alan.', garageEmpty: 'Garajın henüz boş. Bir araç veya koleksiyon kaydettiğinde burada görünecek.',
    local: 'Favoriler yalnızca bu cihazdaki tarayıcıda saklanır. Hesap veya bulut senkronizasyonu etkin değildir.',
    openVehicle: 'Araç pasaportunu aç', linked: 'Bağlantılı araç', noResults: 'Eşleşen koleksiyon bulunamadı.',
    concept: 'Konsept · satışta değil',
  },
} as const

const STORAGE_KEY = 'mavrion-classic-favorites-v1'

export function DiscoveryGarage({ language }: DiscoveryGarageProps) {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      const parsed: unknown = stored ? JSON.parse(stored) : []
      const allowedIds = new Set([demoVehicle.id, ...demoCollections.map((item) => item.id)])
      return Array.isArray(parsed) ? [...new Set(parsed.filter((item): item is string => typeof item === 'string' && allowedIds.has(item)))] : []
    } catch {
      return []
    }
  })
  const t = words[language]

  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)) } catch { /* Storage may be unavailable. */ }
  }, [favorites])

  const visibleCollections = useMemo(() => demoCollections.filter((item) => {
    const matchesFilter = filter === 'all'
      || (filter === 'originals' && item.kind === 'mavrion_originals')
      || (filter === 'creators' && item.kind === 'creator_market')
      || (filter === 'favorites' && favorites.includes(item.id))
    const text = (item.title + ' ' + item.creator + ' ' + item.kind).toLowerCase()
    return matchesFilter && text.includes(query.toLowerCase().trim())
  }), [filter, favorites, query])

  const toggleFavorite = (id: string) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const vehicleSaved = favorites.includes(demoVehicle.id)
  const normalizedQuery = query.toLowerCase().trim()
  const vehicleIsIncluded = filter === 'all' || (filter === 'favorites' && vehicleSaved)
  const vehicleMatches = vehicleIsIncluded && (normalizedQuery === '' || demoVehicle.title.toLowerCase().includes(normalizedQuery) || ['vehicle', 'car', 'araç'].includes(normalizedQuery))

  return (
    <section className="discovery section-wrap" aria-labelledby="discovery-title">
      <div className="discovery-heading">
        <div><p className="eyebrow">{t.eyebrow}</p><h2 id="discovery-title">{t.title}</h2><p>{t.intro}</p></div>
      </div>
      <div className="discovery-tools">
        <label className="search-field"><span className="visually-hidden">{t.search}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} /></label>
        <div className="filter-row" aria-label="Collection filters">
          {(['all', 'originals', 'creators', 'favorites'] as Filter[]).map((item) => <button key={item} className={filter === item ? 'filter-chip active' : 'filter-chip'} onClick={() => setFilter(item)}>{t[item]}</button>)}
        </div>
      </div>
      {(visibleCollections.length || vehicleMatches) ? <div className="discovery-grid" aria-live="polite">
        {vehicleMatches && <article className="discovery-card vehicle-discovery-card">
          <div className="discovery-art vehicle-discovery-art"><span>1967</span><small>MAVRION PASSPORT</small></div>
          <div className="discovery-card-copy"><span className="discovery-type">{t.vehicle}</span><h3>{demoVehicle.title}</h3><p>{demoVehicle.description}</p><span className="concept-tag">{t.concept}</span>
            <div className="linked-vehicle"><span>{t.linked}</span><strong>{demoVehicle.title}</strong></div>
            <a className="passport-link" href="#passport">{t.openVehicle}</a>
            <button className={vehicleSaved ? 'favorite-button is-saved' : 'favorite-button'} onClick={() => toggleFavorite(demoVehicle.id)} aria-pressed={vehicleSaved}>{vehicleSaved ? '♥ ' + t.saved : '♡ ' + t.save}</button>
          </div>
        </article>}
        {visibleCollections.map((item) => {
          const saved = favorites.includes(item.id)
          return <article className="discovery-card" key={item.id}>
            <div className={'discovery-art ' + (item.kind === 'creator_market' ? 'creator-art' : '')}><span>{item.artworkMark}</span><small>{item.editionLabel}</small></div>
            <div className="discovery-card-copy"><span className="discovery-type">{item.kind === 'mavrion_originals' ? t.originals : t.creators}</span><h3>{item.title}</h3><p>{item.creator}</p><span className="concept-tag">{t.concept}</span>
              <div className="linked-vehicle"><span>{t.linked}</span><strong>{demoVehicle.title}</strong></div>
              <button className={saved ? 'favorite-button is-saved' : 'favorite-button'} onClick={() => toggleFavorite(item.id)} aria-pressed={saved}>{saved ? '♥ ' + t.saved : '♡ ' + t.save}</button>
            </div>
          </article>
        })}
      </div> : <p className="empty-state">{t.noResults}</p>}
      <section className="garage-panel" aria-labelledby="garage-title">
        <div className="garage-heading"><div><p className="eyebrow">{t.garage}</p><h3 id="garage-title">{t.garageTitle}</h3></div><span className="garage-count">{favorites.length} / {demoCollections.length + 1}</span></div>
        {favorites.length === 0 ? <p className="empty-state">{t.garageEmpty}</p> : <div className="garage-items">
          {vehicleSaved && <article className="garage-item"><span className="garage-icon">車</span><div><small>{t.vehicle}</small><strong>{demoVehicle.title}</strong><a href="#passport">{t.openVehicle}</a></div><button onClick={() => toggleFavorite(demoVehicle.id)} aria-label={t.remove}>×</button></article>}
          {demoCollections.filter((item) => favorites.includes(item.id)).map((item) => <article className="garage-item" key={item.id}><span className="garage-icon">{item.artworkMark}</span><div><small>{t.collection}</small><strong>{item.title}</strong><a href="#collectibles">{t.collection}</a></div><button onClick={() => toggleFavorite(item.id)} aria-label={t.remove}>×</button></article>)}
        </div>}
        <p className="local-storage-note">{t.local}</p>
      </section>
    </section>
  )
}
