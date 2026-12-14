import { useEffect, useState, type CSSProperties } from 'react'
import artworkUrl from '../assets/the-chrome-halo.webp'

type Language = 'en' | 'tr'

export function FounderArtwork({ language }: { language: Language }) {
  const tr = language === 'tr'
  const [isOpen, setIsOpen] = useState(false)
  const panel: CSSProperties = { display: 'grid', gridTemplateColumns: 'minmax(0, 1.35fr) minmax(220px, .8fr)', gap: 'clamp(18px, 3vw, 34px)', alignItems: 'center', padding: 'clamp(18px, 3vw, 30px)', border: '1px solid rgba(135, 170, 210, .22)', borderRadius: '18px', background: 'linear-gradient(135deg, rgba(18, 27, 40, .96), rgba(7, 12, 20, .98))' }
  const image: CSSProperties = { display: 'block', width: '100%', aspectRatio: '1.5 / 1', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(180, 200, 225, .16)' }

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return <section className="marketplace-section founder-original-feature" aria-labelledby="founder-original-title">
    <div style={{ ...panel }}>
      <button type="button" onClick={() => setIsOpen(true)} aria-label={tr ? 'Krom Hale eserini büyük görüntüle' : 'View The Chrome Halo artwork enlarged'} style={{ display: 'block', width: '100%', padding: 0, border: 0, background: 'transparent', cursor: 'zoom-in', borderRadius: '12px' }}>
        <img src={artworkUrl} alt={tr ? 'MAVRION CLASSIC Kurucu Koleksiyonu için krom halka önünde siyah klasik otomobil eseri' : 'Black classic automobile artwork before a luminous chrome halo, selected for the MAVRION CLASSIC Founder Collection'} style={image}/>
        <span className="marketplace-help" style={{ display: 'block', marginTop: '8px', textAlign: 'center' }}>{tr ? 'Büyütmek için görsele dokun' : 'Tap image to enlarge'}</span>
      </button>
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
    {isOpen && <div role="dialog" aria-modal="true" aria-label={tr ? 'Krom Hale büyük görsel' : 'The Chrome Halo enlarged artwork'} onClick={() => setIsOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: 'rgba(0, 0, 0, .94)', cursor: 'zoom-out' }}>
      <button type="button" onClick={() => setIsOpen(false)} aria-label={tr ? 'Kapat' : 'Close'} style={{ position: 'absolute', top: 'max(16px, env(safe-area-inset-top))', right: '16px', zIndex: 1, width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,.35)', background: 'rgba(20,25,32,.85)', color: '#fff', fontSize: '28px', lineHeight: 1, cursor: 'pointer' }}>×</button>
      <img src={artworkUrl} alt={tr ? 'Krom Hale — büyük görünüm' : 'The Chrome Halo — enlarged view'} onClick={event => event.stopPropagation()} style={{ display: 'block', maxWidth: '100%', maxHeight: 'calc(100dvh - 32px)', width: 'auto', height: 'auto', objectFit: 'contain', borderRadius: '8px', cursor: 'default' }}/>
    </div>}
  </section>
}
