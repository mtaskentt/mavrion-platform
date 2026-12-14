import type { CSSProperties } from 'react'
import artworkUrl from '../assets/the-chrome-halo.webp'

type Language = 'en' | 'tr'

export function FounderArtwork({ language }: { language: Language }) {
  const tr = language === 'tr'
  const panel: CSSProperties = { display: 'grid', gridTemplateColumns: 'minmax(0, 1.35fr) minmax(220px, .8fr)', gap: 'clamp(18px, 3vw, 34px)', alignItems: 'center', padding: 'clamp(18px, 3vw, 30px)', border: '1px solid rgba(135, 170, 210, .22)', borderRadius: '18px', background: 'linear-gradient(135deg, rgba(18, 27, 40, .96), rgba(7, 12, 20, .98))' }
  const image: CSSProperties = { display: 'block', width: '100%', aspectRatio: '1.5 / 1', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(180, 200, 225, .16)' }
  return <section className="marketplace-section founder-original-feature" aria-labelledby="founder-original-title">
    <div style={{ ...panel }}>
      <img src={artworkUrl} alt={tr ? 'MAVRION CLASSIC Kurucu Koleksiyonu için krom halka önünde siyah klasik otomobil eseri' : 'Black classic automobile artwork before a luminous chrome halo, selected for the MAVRION CLASSIC Founder Collection'} style={image}/>
      <div>
        <p className="eyebrow" style={{ letterSpacing: '.16em' }}>MAVRION ORIGINALS · 001</p>
        <h2 id="founder-original-title" style={{ margin: '10px 0 12px' }}>{tr ? 'Krom Hale' : 'The Chrome Halo'}</h2>
        <p style={{ color: 'var(--muted, #aab6c7)', lineHeight: 1.7 }}>{tr ? 'Kurucu Koleksiyonu’nun seçilen ilk dijital sanat eseri. Karanlık bir galeride, krom ve mavi ışık halkası önünde zamansız bir klasik otomobil.' : 'The first selected digital artwork in the Founder Collection: a timeless classic automobile set before a luminous chrome-and-blue halo in a dark gallery.'}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '18px' }}>
          <span className="marketplace-card-status">{tr ? 'KURUCU ESERİ' : 'FOUNDER ARTWORK'}</span>
          <span className="marketplace-card-status">{tr ? 'İLK ESER · 001' : 'FIRST WORK · 001'}</span>
        </div>
        <p className="marketplace-help" style={{ marginTop: '16px' }}>{tr ? 'Dijital sergi görseli · Henüz NFT olarak basılmadı veya blokzincire kaydedilmedi.' : 'Digital exhibition artwork · Not yet minted as an NFT or recorded on a blockchain.'}</p>
      </div>
    </div>
  </section>
}
