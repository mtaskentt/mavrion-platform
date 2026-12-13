import { useEffect, useState, type FormEvent } from 'react'
import type { LocalEcosystemDraft, LocalVehiclePassportDraft, LocalCollectibleDraft, LocalEvidenceDraft, LocalEvidenceKind } from '../types/domain'
import { StudioMintPanel } from './StudioMintPanel'

type Language = 'en' | 'tr'
const STORAGE_KEY = 'mavrion-classic-ecosystem-drafts-v1'
const copy = {
  en: {
    eyebrow:'MAVRION CLASSIC STUDIO', title:'Build your collection universe.', intro:'Create a vehicle passport draft, then connect a digital collectible concept to that vehicle. Both stay on this device.',
    vehicle:'Create vehicle passport', collectible:'Create digital collectible', make:'Make / marque', model:'Model', year:'Model year', region:'Country / broad region', description:'Description and known history',
    alias:'Creator / collector alias', titleField:'Artwork title', collectionName:'Collection name', category:'Collection theme', editionSize:'Planned edition size', artwork:'Original artwork file (PNG, JPG or WebP)', artworkHint:'Choose artwork you created or are licensed to use (max 450 KB).', rightsConfirm:'I created this artwork or have permission to use and publish it.', artworkRequired:'Add an original artwork file and confirm its usage rights.', artworkTooLarge:'Artwork must be PNG, JPG or WebP and no larger than 450 KB.', storageLimit:'Local draft storage is nearly full. Export a backup and remove unused artwork before adding more.', collectionMismatch:'This collection already uses a different creator, theme or edition size. Keep the collection details consistent.', editionFull:'This collection has reached its planned edition size.', duplicateArtworkTitle:'This artwork title is already used in this collection.', collectionHint:'e.g. Heritage Machines — Series 01', linkedVehicle:'Link to a vehicle (optional)', noVehicle:'No linked vehicle', vehicleHint:'e.g. Mercedes-Benz', modelHint:'e.g. 280 SL', regionHint:'e.g. Türkiye',
    descriptionHint:'Write only information you are entitled to share. Separate documented facts from personal statements.', aliasHint:'Display alias only', collectibleHint:'Name this digital artwork or collectible concept', collectibleDescription:'Concept description', collectibleDescriptionHint:'Describe the idea. Do not use artwork without the necessary rights.',
    createVehicle:'Save vehicle draft', createCollectible:'Save collectible draft', saved:'Saved locally on this device.', records:'Your local ecosystem drafts', empty:'No local drafts yet. Start by creating a vehicle passport.',
    vehicleTag:'VEHICLE PASSPORT', collectibleTag:'DIGITAL COLLECTIBLE', status:'LOCAL DRAFT · NOT INDEPENDENTLY VERIFIED', delete:'Delete', export:'Export backup (JSON)', import:'Import backup', importError:'Backup could not be imported. Check that it is a valid MAVRION CLASSIC backup.', imported:'Backup imported. Existing drafts were kept; duplicate records were skipped.', linkedDelete:'This vehicle has linked records. Delete its evidence and collectibles first.',
    privacy:'Privacy: drafts are stored only in this browser on this device. No account, cloud sync, public listing or server upload is active. Avoid full VINs, personal identity data and private documents.',
    rwaTitle:'RWA layer — preparation only', rwaText:'Physical ownership, fractional rights, investment or revenue claims are not created by this prototype. Any future RWA feature requires verified title, legal agreements, custody arrangements and jurisdiction-specific compliance before it can be offered.',
    linkVehicle:'Linked vehicle', notLinked:'Not linked', rights:'Rights review: not completed', chain:'Blockchain: not minted', sale:'Availability: not for sale', yearError:'Enter a valid year between 1886 and 2100.', noEvidence:'Evidence: not submitted', evidence:'Add evidence reference', evidenceKind:'Evidence type', evidenceSource:'Source reference / filename', evidenceDescription:'What does this evidence relate to?', createEvidence:'Save evidence reference', evidenceTag:'EVIDENCE REFERENCE', evidencePending:'Submitted · not verified', gallery:'COLLECTION GALLERY', galleryTitle:'Your collections', galleryEmpty:'Your first collection will appear here after you save an artwork.', items:'Works', progress:'Edition progress', openCollection:'View collection', closeCollection:'Close preview', detailTitle:'Artwork details', creatorLabel:'Creator', editionLabel:'Edition', vehicleLabel:'Linked vehicle', artworkDescription:'About this work', mintOnTestnet:'Mint NFT on Shasta Testnet', exportMetadata:'Export metadata JSON', metadataNotice:'Metadata draft exported. Artwork image is not hosted; this file does not mint or list an NFT.', downloadArtwork:'Download artwork file', exportCollection:'Export collection package', collectionPackageNotice:'Collection package exported. It contains local drafts only; it does not verify, mint or list assets.',
  },
  tr: {
    eyebrow:'MAVRION CLASSIC STÜDYO', title:'Koleksiyon evrenini oluştur.', intro:'Bir araç pasaportu taslağı oluştur, ardından o araca dijital koleksiyon konsepti bağla. İkisi de bu cihazda kalır.',
    vehicle:'Araç pasaportu oluştur', collectible:'Dijital koleksiyon oluştur', make:'Marka', model:'Model', year:'Model yılı', region:'Ülke / genel bölge', description:'Açıklama ve bilinen geçmiş',
    alias:'Üretici / koleksiyoner takma adı', titleField:'Eser adı', collectionName:'Koleksiyon adı', category:'Koleksiyon teması', editionSize:'Planlanan edisyon adedi', artwork:'Özgün eser dosyası (PNG, JPG veya WebP)', artworkHint:'Kendi oluşturduğun veya kullanma lisansına sahip olduğun eseri seç (en fazla 450 KB).', rightsConfirm:'Bu eseri ben oluşturdum veya kullanma ve yayımlama iznine sahibim.', artworkRequired:'Özgün eser dosyası ekle ve kullanım hakkını onayla.', artworkTooLarge:'Eser PNG, JPG veya WebP olmalı ve 450 KB boyutunu aşmamalı.', storageLimit:'Yerel taslak alanı dolmak üzere. Yedek al ve yeni eser eklemeden önce kullanılmayan görselleri sil.', collectionMismatch:'Bu koleksiyonda farklı üretici, tema veya edisyon adedi kullanılmış. Koleksiyon bilgilerini tutarlı tut.', editionFull:'Bu koleksiyon planlanan edisyon sayısına ulaştı.', duplicateArtworkTitle:'Bu eser adı koleksiyonda zaten kullanılıyor.', collectionHint:'Örn. Heritage Machines — Seri 01', linkedVehicle:'Bir araca bağla (isteğe bağlı)', noVehicle:'Bağlantılı araç yok', vehicleHint:'Örn. Mercedes-Benz', modelHint:'Örn. 280 SL', regionHint:'Örn. Türkiye',
    descriptionHint:'Yalnızca paylaşma hakkın olan bilgileri yaz. Belgeli gerçekleri kişisel beyanlardan ayır.', aliasHint:'Yalnızca görünen takma ad', collectibleHint:'Dijital eser veya koleksiyon konseptine ad ver', collectibleDescription:'Konsept açıklaması', collectibleDescriptionHint:'Fikri açıkla. Gerekli haklar olmadan eser kullanma.',
    createVehicle:'Araç taslağını kaydet', createCollectible:'Koleksiyon taslağını kaydet', saved:'Bu cihaza yerel olarak kaydedildi.', records:'Yerel ekosistem taslakların', empty:'Henüz yerel taslak yok. Bir araç pasaportu oluşturarak başla.',
    vehicleTag:'ARAÇ PASAPORTU', collectibleTag:'DİJİTAL KOLEKSİYON', status:'YEREL TASLAK · BAĞIMSIZ OLARAK DOĞRULANMADI', delete:'Sil', export:'Yedek dışa aktar (JSON)', import:'Yedeği içe aktar', importError:'Yedek içe aktarılamadı. Geçerli bir MAVRION CLASSIC yedeği olduğundan emin ol.', imported:'Yedek içe aktarıldı. Mevcut taslaklar korundu; yinelenen kayıtlar atlandı.', linkedDelete:'Bu araca bağlı kayıtlar var. Önce kanıt ve koleksiyon kayıtlarını sil.',
    privacy:'Gizlilik: taslaklar yalnızca bu cihazdaki tarayıcıda saklanır. Hesap, bulut senkronizasyonu, herkese açık liste veya sunucuya yükleme yoktur. Tam VIN/şasi numarası, kişisel kimlik bilgisi veya özel belge ekleme.',
    rwaTitle:'RWA katmanı — yalnızca hazırlık', rwaText:'Bu prototip gerçek mülkiyet, paylı hak, yatırım veya gelir hakkı oluşturmaz. Gelecekteki bir RWA özelliği sunulmadan önce mülkiyetin doğrulanması, hukuki sözleşmeler, saklama düzenlemeleri ve ilgili ülkelerin mevzuatına uyum gerekir.',
    linkVehicle:'Bağlantılı araç', notLinked:'Bağlantı yok', rights:'Hak incelemesi: yapılmadı', chain:'Blockchain: mint edilmedi', sale:'Durum: satışta değil', yearError:'1886 ile 2100 arasında geçerli bir yıl gir.', noEvidence:'Kanıt: henüz sunulmadı', evidence:'Kanıt referansı ekle', evidenceKind:'Kanıt türü', evidenceSource:'Kaynak referansı / dosya adı', evidenceDescription:'Bu kanıt neyle ilgili?', createEvidence:'Kanıt referansını kaydet', evidenceTag:'KANIT REFERANSI', evidencePending:'Gönderildi · doğrulanmadı', gallery:'KOLEKSİYON GALERİSİ', galleryTitle:'Koleksiyonların', galleryEmpty:'Bir eser kaydettiğinde ilk koleksiyonun burada görünecek.', items:'Eser', progress:'Edisyon ilerlemesi', openCollection:'Koleksiyonu görüntüle', closeCollection:'Önizlemeyi kapat', detailTitle:'Eser detayları', creatorLabel:'Üretici', editionLabel:'Edisyon', vehicleLabel:'Bağlantılı araç', artworkDescription:'Eser hakkında', mintOnTestnet:'Shasta Test Ağı’nda NFT basımını başlat', exportMetadata:'Metadata JSON dışa aktar', metadataNotice:'Metadata taslağı dışa aktarıldı. Görsel internete yüklenmedi; bu dosya NFT basmaz veya satışa çıkarmaz.', downloadArtwork:'Eser görselini indir', exportCollection:'Koleksiyon paketini dışa aktar', collectionPackageNotice:'Koleksiyon paketi dışa aktarıldı. Yalnızca yerel taslakları içerir; doğrulama, mint veya listeleme yapmaz.',
  },
} satisfies Record<Language, Record<string,string>>

function loadDrafts(): LocalEcosystemDraft[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(value) || value.length > 500) return []
    const valid = value.filter((item): item is LocalEcosystemDraft => {
      if (!item || typeof item !== 'object') return false
      const r = item as Record<string, unknown>
      if (typeof r.id !== 'string' || !r.id.trim() || r.id.length > 80 || typeof r.createdAt !== 'string' || !Number.isFinite(Date.parse(r.createdAt)) || r.status !== 'local_draft_not_verified') return false
      if (r.recordType === 'vehicle_passport') return typeof r.make === 'string' && r.make.length <= 50 && typeof r.model === 'string' && r.model.length <= 50 && typeof r.year === 'number' && Number.isInteger(r.year) && (r.year === 0 || r.year >= 1886 && r.year <= 2100) && typeof r.region === 'string' && r.region.length <= 60 && typeof r.description === 'string' && r.description.length <= 1200 && r.evidenceStatus === 'not_submitted'
      if (r.recordType === 'evidence_reference') return typeof r.linkedVehicleId === 'string' && r.linkedVehicleId.length <= 80 && typeof r.kind === 'string' && ['invoice_reference','inspection_reference','photo_reference','restoration_reference','ownership_reference','other_reference'].includes(r.kind) && typeof r.sourceLabel === 'string' && r.sourceLabel.length <= 100 && typeof r.description === 'string' && r.description.length <= 800 && r.verificationStatus === 'submitted_not_verified'
      if (r.recordType === 'digital_collectible') return typeof r.title === 'string' && r.title.length <= 80 && typeof r.creatorAlias === 'string' && r.creatorAlias.length <= 40 && typeof r.linkedVehicleId === 'string' && r.linkedVehicleId.length <= 80 && typeof r.description === 'string' && r.description.length <= 1200 && r.rightsStatus === 'not_reviewed' && r.blockchainStatus === 'not_minted' && r.saleStatus === 'not_for_sale' && (r.collectionName === undefined || typeof r.collectionName === 'string' && r.collectionName.length <= 80) && (r.category === undefined || ['heritage_vehicle','automotive_detail','restoration_story','design_study','archive_poster','original_art'].includes(String(r.category))) && (r.editionSize === undefined || typeof r.editionSize === 'number' && Number.isInteger(r.editionSize) && r.editionSize >= 1 && r.editionSize <= 10000) && (r.editionNumber === undefined || typeof r.editionNumber === 'number' && Number.isInteger(r.editionNumber) && r.editionNumber >= 1 && typeof r.editionSize === 'number' && r.editionNumber <= r.editionSize) && (r.artworkDataUrl === undefined || typeof r.artworkDataUrl === 'string' && r.artworkDataUrl.length <= 650000 && /^data:image\/(png|jpeg|webp);base64,/.test(r.artworkDataUrl)) && (r.artworkFileName === undefined || typeof r.artworkFileName === 'string' && r.artworkFileName.length <= 120) && (r.rightsConfirmed === undefined || r.rightsConfirmed === true)
      return false
    })
    const unique: LocalEcosystemDraft[] = []
    const seenIds = new Set<string>()
    for (const item of valid) {
      if (seenIds.has(item.id)) continue
      seenIds.add(item.id)
      unique.push(item)
    }
    const vehicleIds = new Set(unique.filter((item): item is LocalVehiclePassportDraft => item.recordType === 'vehicle_passport').map(item => item.id))
    const linked = unique.filter(item => { if (item.recordType === 'vehicle_passport') return true; if (item.recordType === 'digital_collectible' && item.linkedVehicleId === '') return true; return item.recordType === 'evidence_reference' && item.linkedVehicleId === '' || vehicleIds.has(item.linkedVehicleId) })
    const invalidGroups = invalidCollectionKeys(linked)
    return linked.filter(item => item.recordType !== 'digital_collectible' || !invalidGroups.has((item.collectionName || item.title).trim().toLocaleLowerCase()))
  } catch { return [] }
}
function invalidCollectionKeys(records: LocalEcosystemDraft[]): Set<string> {
  const groups = new Map<string, LocalCollectibleDraft[]>()
  for (const item of records) {
    if (item.recordType !== 'digital_collectible') continue
    const key = (item.collectionName || item.title).trim().toLocaleLowerCase()
    const group = groups.get(key) || []
    group.push(item)
    groups.set(key, group)
  }
  const invalid = new Set<string>()
  for (const [key, group] of groups) {
    const first = group[0]
    const hasEditionMetadata = group.some(item => item.editionSize !== undefined || item.editionNumber !== undefined)
    const inconsistent = group.some(item =>
      item.creatorAlias.trim().toLocaleLowerCase() !== first.creatorAlias.trim().toLocaleLowerCase() ||
      item.category !== first.category ||
      item.editionSize !== first.editionSize
    )
    const duplicateTitle = group.some(item => group.some(other => other.id !== item.id && other.title.trim().toLocaleLowerCase() === item.title.trim().toLocaleLowerCase()))
    let invalidEdition = false
    if (hasEditionMetadata) {
      invalidEdition = first.editionSize === undefined || group.length > first.editionSize
      const numbers = new Set<number>()
      for (const item of group) {
        if (item.editionNumber === undefined || !Number.isInteger(item.editionNumber) || item.editionNumber < 1 || item.editionNumber > (first.editionSize || 0) || numbers.has(item.editionNumber)) invalidEdition = true
        if (item.editionNumber !== undefined) numbers.add(item.editionNumber)
      }
    }
    if (inconsistent || duplicateTitle || invalidEdition) invalid.add(key)
  }
  return invalid
}

function createId() { return typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : 'draft-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,9) }

export function EcosystemStudio({ language }: { language: Language }) {
  const t = copy[language]
  const [drafts,setDrafts] = useState<LocalEcosystemDraft[]>(loadDrafts)
  const [selectedCollectionKey,setSelectedCollectionKey] = useState<string | null>(null)
  const [selectedArtworkId,setSelectedArtworkId] = useState<string | null>(null)
  const [mintCollectible,setMintCollectible] = useState<LocalCollectibleDraft | null>(null)
  const [make,setMake] = useState(''); const [model,setModel] = useState(''); const [year,setYear] = useState(''); const [region,setRegion] = useState(''); const [vehicleDescription,setVehicleDescription] = useState('')
  const [evidenceVehicleId,setEvidenceVehicleId] = useState(''); const [evidenceKind,setEvidenceKind] = useState<LocalEvidenceKind>('invoice_reference'); const [evidenceSource,setEvidenceSource] = useState(''); const [evidenceDescription,setEvidenceDescription] = useState('')
  const [creatorAlias,setCreatorAlias] = useState(''); const [collectibleTitle,setCollectibleTitle] = useState(''); const [collectionName,setCollectionName] = useState(''); const [category,setCategory] = useState<NonNullable<LocalCollectibleDraft['category']>>('heritage_vehicle'); const [editionSize,setEditionSize] = useState(''); const [artworkDataUrl,setArtworkDataUrl] = useState(''); const [artworkFileName,setArtworkFileName] = useState(''); const [rightsConfirmed,setRightsConfirmed] = useState(false); const [linkedVehicleId,setLinkedVehicleId] = useState(''); const [collectibleDescription,setCollectibleDescription] = useState(''); const [notice,setNotice] = useState('')
  useEffect(() => { try { window.localStorage.setItem(STORAGE_KEY,JSON.stringify(drafts)) } catch { /* JSON export remains available. */ } },[drafts])
  const vehicles = drafts.filter((item): item is LocalVehiclePassportDraft => item.recordType === 'vehicle_passport')
  const collectionGroups = drafts.filter((item): item is LocalCollectibleDraft => item.recordType === 'digital_collectible').reduce((groups, item) => { const key = (item.collectionName || item.title).trim().toLocaleLowerCase(); const group = groups.get(key) || []; group.push(item); groups.set(key, group); return groups }, new Map<string, LocalCollectibleDraft[]>())
  function addVehicle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const numericYear=year.trim() ? Number(year) : 0
    if (year.trim() && (!Number.isInteger(numericYear)||numericYear<1886||numericYear>2100)) { setNotice(t.yearError); return }
    const record: LocalVehiclePassportDraft={id:createId(),recordType:'vehicle_passport',make:make.trim(),model:model.trim(),year:numericYear,region:region.trim(),description:vehicleDescription.trim(),createdAt:new Date().toISOString(),status:'local_draft_not_verified',evidenceStatus:'not_submitted'}
    setDrafts(current=>[record,...current]); setMake('');setModel('');setRegion('');setVehicleDescription('');setNotice(t.saved)
  }
  function handleArtworkChange(event: FormEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    if (!file) return
    if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 450 * 1024) { event.currentTarget.value = ''; setNotice(t.artworkTooLarge); return }
    const reader = new FileReader()
    reader.onload = () => {
      const result = String(reader.result || '')
      if (!/^data:image\/(png|jpeg|webp);base64,/.test(result) || result.length > 650000) { setNotice(t.artworkTooLarge); return }
      setArtworkDataUrl(result); setArtworkFileName(file.name); setNotice('')
    }
    reader.onerror = () => setNotice(t.artworkTooLarge)
    reader.readAsDataURL(file)
  }
  function addCollectible(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    
    const parsedEdition = editionSize.trim() ? Number(editionSize) : undefined
    if (parsedEdition !== undefined && (!Number.isInteger(parsedEdition) || parsedEdition < 1 || parsedEdition > 10000)) { setNotice(t.artworkRequired); return }
    const normalizedCollection = (collectionName.trim() || collectibleTitle.trim() || 'untitled').toLocaleLowerCase()
    const existingCollection = drafts.filter((item): item is LocalCollectibleDraft => item.recordType === 'digital_collectible' && (item.collectionName || item.title).trim().toLocaleLowerCase() === normalizedCollection)
    if (parsedEdition !== undefined && existingCollection.some(item => item.editionSize !== undefined && item.editionSize !== parsedEdition)) { setNotice(t.collectionMismatch); return }
    if (parsedEdition !== undefined && existingCollection.length >= parsedEdition) { setNotice(t.editionFull); return }
    if (collectibleTitle.trim() && existingCollection.some(item => item.title.trim().toLocaleLowerCase() === collectibleTitle.trim().toLocaleLowerCase())) { setNotice(t.duplicateArtworkTitle); return }
    const usedEditionNumbers = new Set(existingCollection.map(item => item.editionNumber).filter((value): value is number => typeof value === 'number'))
    const nextEditionNumber = parsedEdition === undefined ? undefined : Array.from({ length: parsedEdition }, (_, index) => index + 1).find(number => !usedEditionNumbers.has(number))
    if (parsedEdition !== undefined && !nextEditionNumber) { setNotice(t.editionFull); return }
    const record: LocalCollectibleDraft={id:createId(),recordType:'digital_collectible',title:collectibleTitle.trim(),creatorAlias:creatorAlias.trim(),linkedVehicleId,description:collectibleDescription.trim(),collectionName:collectionName.trim(),category,editionSize:parsedEdition,editionNumber:nextEditionNumber,artworkDataUrl:artworkDataUrl || undefined,artworkFileName:artworkFileName || undefined,rightsConfirmed:rightsConfirmed || undefined,rightsStatus:'not_reviewed',blockchainStatus:'not_minted',saleStatus:'not_for_sale',createdAt:new Date().toISOString(),status:'local_draft_not_verified'}
    if (JSON.stringify([record,...drafts]).length > 2_000_000) { setNotice(t.storageLimit); return }
    setDrafts(current=>[record,...current]);setCollectibleTitle('');setCollectionName('');setCreatorAlias('');setLinkedVehicleId('');setCollectibleDescription('');setArtworkDataUrl('');setArtworkFileName('');setRightsConfirmed(false);setEditionSize('');setNotice(t.saved)
  }
  function addEvidence(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const record: LocalEvidenceDraft={id:createId(),recordType:'evidence_reference',linkedVehicleId:evidenceVehicleId,kind:evidenceKind,sourceLabel:evidenceSource.trim(),description:evidenceDescription.trim(),createdAt:new Date().toISOString(),status:'local_draft_not_verified',verificationStatus:'submitted_not_verified'}
    setDrafts(current=>[record,...current]);setEvidenceSource('');setEvidenceDescription('');setNotice(t.saved)
  }
  function exportBackup() {
    const payload={format:'mavrion-classic-ecosystem-drafts',version:1,exportedAt:new Date().toISOString(),records:drafts}
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const anchor=document.createElement('a')
    anchor.href=url;anchor.download='mavrion-classic-ecosystem-backup.json';document.body.appendChild(anchor);anchor.click();anchor.remove();URL.revokeObjectURL(url)
  }
  function importBackup(event: FormEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return
    if (file.size > 2_000_000) { setNotice(t.importError); return }
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const payload: unknown = JSON.parse(String(reader.result || ''))
        if (!payload || typeof payload !== 'object') throw new Error('Invalid backup')
        const data = payload as { format?: unknown; version?: unknown; records?: unknown; collection?: unknown }
        let rawRecords: unknown[]
        if (data.format === 'mavrion-classic-ecosystem-drafts' && data.version === 1 && Array.isArray(data.records)) {
          rawRecords = data.records
        } else if (data.format === 'mavrion-classic-collection-package' && data.version === 1 && data.records && typeof data.records === 'object') {
          const packageRecords = data.records as { collectibles?: unknown; linkedVehicles?: unknown; evidenceReferences?: unknown }
          if (!Array.isArray(packageRecords.collectibles) || !Array.isArray(packageRecords.linkedVehicles) || !Array.isArray(packageRecords.evidenceReferences)) throw new Error('Invalid collection package')
          rawRecords = [...packageRecords.collectibles, ...packageRecords.linkedVehicles, ...packageRecords.evidenceReferences]
        } else {
          throw new Error('Invalid backup')
        }
        if (rawRecords.length > 500) throw new Error('Backup is too large')
        const valid = rawRecords.filter((item): item is LocalEcosystemDraft => {
          if (!item || typeof item !== 'object') return false
          const r = item as Record<string, unknown>
          if (typeof r.id !== 'string' || !r.id.trim() || r.id.length > 80 || typeof r.createdAt !== 'string' || !Number.isFinite(Date.parse(r.createdAt)) || r.status !== 'local_draft_not_verified') return false
          if (r.recordType === 'vehicle_passport') return typeof r.make === 'string' && r.make.length <= 50 && typeof r.model === 'string' && r.model.length <= 50 && typeof r.year === 'number' && Number.isInteger(r.year) && (r.year === 0 || r.year >= 1886 && r.year <= 2100) && typeof r.region === 'string' && r.region.length <= 60 && typeof r.description === 'string' && r.description.length <= 1200 && r.evidenceStatus === 'not_submitted'
          if (r.recordType === 'evidence_reference') return typeof r.linkedVehicleId === 'string' && r.linkedVehicleId.length <= 80 && typeof r.kind === 'string' && ['invoice_reference','inspection_reference','photo_reference','restoration_reference','ownership_reference','other_reference'].includes(r.kind) && typeof r.sourceLabel === 'string' && r.sourceLabel.length <= 100 && typeof r.description === 'string' && r.description.length <= 800 && r.verificationStatus === 'submitted_not_verified'
          if (r.recordType === 'digital_collectible') return typeof r.title === 'string' && r.title.length <= 80 && typeof r.creatorAlias === 'string' && r.creatorAlias.length <= 40 && typeof r.linkedVehicleId === 'string' && r.linkedVehicleId.length <= 80 && typeof r.description === 'string' && r.description.length <= 1200 && r.rightsStatus === 'not_reviewed' && r.blockchainStatus === 'not_minted' && r.saleStatus === 'not_for_sale' && (r.collectionName === undefined || typeof r.collectionName === 'string' && r.collectionName.length <= 80) && (r.category === undefined || ['heritage_vehicle','automotive_detail','restoration_story','design_study','archive_poster','original_art'].includes(String(r.category))) && (r.editionSize === undefined || typeof r.editionSize === 'number' && Number.isInteger(r.editionSize) && r.editionSize >= 1 && r.editionSize <= 10000) && (r.editionNumber === undefined || typeof r.editionNumber === 'number' && Number.isInteger(r.editionNumber) && r.editionNumber >= 1 && typeof r.editionSize === 'number' && r.editionNumber <= r.editionSize) && (r.artworkDataUrl === undefined || typeof r.artworkDataUrl === 'string' && r.artworkDataUrl.length <= 650000 && /^data:image\/(png|jpeg|webp);base64,/.test(r.artworkDataUrl)) && (r.artworkFileName === undefined || typeof r.artworkFileName === 'string' && r.artworkFileName.length <= 120) && (r.rightsConfirmed === undefined || r.rightsConfirmed === true)
          return false
        })
        if (valid.length !== rawRecords.length) throw new Error('Invalid records')
        const incomingIds = new Set<string>()
        for (const item of valid) {
          if (incomingIds.has(item.id)) throw new Error('Duplicate record ID')
          incomingIds.add(item.id)
        }
        const existingById = new Map(drafts.map(item => [item.id, item]))
        for (const item of valid) {
          const existing = existingById.get(item.id)
          if (existing && JSON.stringify(existing) !== JSON.stringify(item)) throw new Error('Conflicting record ID')
        }
        const newRecords = valid.filter(item => !existingById.has(item.id))
        const availableVehicleIds = new Set([...drafts, ...newRecords].filter((item): item is LocalVehiclePassportDraft => item.recordType === 'vehicle_passport').map(item => item.id))
        const hasBrokenLink = newRecords.some(item => item.recordType === 'evidence_reference' ? !availableVehicleIds.has(item.linkedVehicleId) : item.recordType === 'digital_collectible' ? item.linkedVehicleId !== '' && !availableVehicleIds.has(item.linkedVehicleId) : false)
        if (hasBrokenLink) throw new Error('Broken vehicle reference')
        const combined = [...drafts, ...newRecords]
        if (invalidCollectionKeys(combined).size > 0) throw new Error('Invalid collection integrity')
        setDrafts(current => {
          const currentById = new Map(current.map(item => [item.id, item]))
          const safeNewRecords = newRecords.filter(item => !currentById.has(item.id))
          return [...current, ...safeNewRecords]
        })
        setNotice(t.imported)
      } catch {
        setNotice(t.importError)
      }
    }
    reader.onerror = () => setNotice(t.importError)
    reader.readAsText(file)
  }
  function exportArtworkMetadata(item: LocalCollectibleDraft) {
    const metadata = {
      name: item.title,
      description: item.description,
      attributes: [
        { trait_type: 'Collection', value: item.collectionName || item.title },
        { trait_type: 'Creator', value: item.creatorAlias },
        { trait_type: 'Category', value: item.category || 'unclassified' },
        { trait_type: 'Edition', value: item.editionNumber || 1 },
        { trait_type: 'Planned edition size', value: item.editionSize || 1 },
        { trait_type: 'Rights review', value: 'not_reviewed' },
        { trait_type: 'Blockchain status', value: 'not_minted' },
        { trait_type: 'Sale status', value: 'not_for_sale' },
      ],
      mavrion: {
        format: 'mavrion-classic-metadata-draft',
        version: 1,
        status: 'local_draft_not_verified',
        imageStatus: item.artworkDataUrl ? 'local_device_only_not_hosted' : 'not_available',
        localArtworkFileName: item.artworkFileName || null,
        linkedVehicleDraft: item.linkedVehicleId ? 'linked_local_draft' : null,
        exportedAt: new Date().toISOString(),
        disclaimer: 'Draft metadata only. No public image URI, ownership rights, verification, blockchain token, minting, or sale is created by this file.',
      },
    }
    const blob = new Blob([JSON.stringify(metadata, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = (item.title.trim().replace(/[^a-z0-9-_]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60) || 'mavrion-artwork') + '-metadata-draft.json'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
    setNotice(t.metadataNotice)
  }
  function exportCollectionPackage(items: LocalCollectibleDraft[]) {
    const vehicleIds = new Set(items.map(item => item.linkedVehicleId).filter(Boolean))
    const vehiclesForCollection = drafts.filter((item): item is LocalVehiclePassportDraft => item.recordType === 'vehicle_passport' && vehicleIds.has(item.id))
    const evidenceForCollection = drafts.filter((item): item is LocalEvidenceDraft => item.recordType === 'evidence_reference' && vehicleIds.has(item.linkedVehicleId))
    const payload = {
      format: 'mavrion-classic-collection-package', version: 1, exportedAt: new Date().toISOString(), status: 'local_draft_not_verified',
      collection: items[0]?.collectionName || items[0]?.title || 'MAVRION CLASSIC',
      records: { collectibles: items, linkedVehicles: vehiclesForCollection, evidenceReferences: evidenceForCollection },
      disclaimer: 'Portable local draft package only. Records and evidence are unverified; artwork remains embedded as local data. No ownership, blockchain token, minting, public hosting or sale is created.'
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = (payload.collection.trim().replace(/[^a-z0-9-_]+/gi, '-').replace(/^-|-$/g, '').slice(0, 50) || 'mavrion-collection') + '-collection-package.json'
    document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url)
    setNotice(t.collectionPackageNotice)
  }
  function deleteRecord(record: LocalEcosystemDraft) {
    if (record.recordType === 'vehicle_passport' && drafts.some(item => item.recordType !== 'vehicle_passport' && item.linkedVehicleId === record.id)) {
      setNotice(t.linkedDelete)
      return
    }
    setDrafts(current => current.filter(item => item.id !== record.id))
  }
  function vehicleName(id:string) { const vehicle=vehicles.find(item=>item.id===id);return vehicle?vehicle.year+' '+vehicle.make+' '+vehicle.model:t.notLinked }
  return <section className="ecosystem-studio section-wrap" id="studio" aria-labelledby="ecosystem-studio-title">
    <div className="ecosystem-studio-heading"><div><p className="eyebrow">{t.eyebrow}</p><h2 id="ecosystem-studio-title">{t.title}</h2><p>{t.intro}</p></div><span>{t.status}</span></div>
    <div className="ecosystem-studio-grid">
      <form className="ecosystem-form" onSubmit={addVehicle}><h3>{t.vehicle}</h3>
        <label>{t.make}<input maxLength={50} value={make} onChange={e=>setMake(e.target.value)} placeholder={t.vehicleHint}/></label>
        <label>{t.model}<input maxLength={50} value={model} onChange={e=>setModel(e.target.value)} placeholder={t.modelHint}/></label>
        <label>{t.year}<input type="number" min="1886" max="2100" value={year} onChange={e=>setYear(e.target.value)} placeholder={language==='tr'?'Örn. 1967':'e.g. 1967'}/></label>
        <label>{t.region}<input maxLength={60} value={region} onChange={e=>setRegion(e.target.value)} placeholder={t.regionHint}/></label>
        <label className="ecosystem-full">{t.description}<textarea rows={3} maxLength={1200} value={vehicleDescription} onChange={e=>setVehicleDescription(e.target.value)} placeholder={t.descriptionHint}/></label>
        <button className="button button-primary" type="submit">{t.createVehicle}</button>
      </form>
      <form className="ecosystem-form" onSubmit={addCollectible}><h3>{t.collectible}</h3>
        <label className="ecosystem-full">{t.collectionName}<input maxLength={80} value={collectionName} onChange={e=>setCollectionName(e.target.value)} placeholder={t.collectionHint}/></label>
        <label>{t.titleField}<input maxLength={80} value={collectibleTitle} onChange={e=>setCollectibleTitle(e.target.value)} placeholder={t.collectibleHint}/></label>
        <label>{t.alias}<input maxLength={40} value={creatorAlias} onChange={e=>setCreatorAlias(e.target.value)} placeholder={t.aliasHint}/></label>
        <label>{t.category}<select value={category} onChange={e=>setCategory(e.target.value as NonNullable<LocalCollectibleDraft['category']>)}>
          <option value="heritage_vehicle">{language==='tr'?'Klasik otomobil':'Heritage vehicle'}</option><option value="automotive_detail">{language==='tr'?'Otomotiv detayları':'Automotive details'}</option><option value="restoration_story">{language==='tr'?'Restorasyon hikâyesi':'Restoration story'}</option><option value="design_study">{language==='tr'?'Tasarım çalışması':'Design study'}</option><option value="archive_poster">{language==='tr'?'Arşiv posteri':'Archive poster'}</option><option value="original_art">{language==='tr'?'Özgün dijital sanat':'Original digital art'}</option>
        </select></label>
        <label>{t.editionSize}<input type="number" min="1" max="10000" step="1" value={editionSize} onChange={e=>setEditionSize(e.target.value)} placeholder={language==='tr'?'Örn. 10':'e.g. 10'}/></label>
        <label className="ecosystem-full">{t.linkedVehicle}<select value={linkedVehicleId} onChange={e=>setLinkedVehicleId(e.target.value)}><option value="">{t.noVehicle}</option>{vehicles.map(v=><option key={v.id} value={v.id}>{v.year} {v.make} {v.model}</option>)}</select></label>
        <label className="ecosystem-full">{t.artwork}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleArtworkChange}/><small className="artwork-help">{t.artworkHint}</small></label>
        {artworkDataUrl&&<div className="ecosystem-full artwork-preview-wrap"><img className="ecosystem-artwork-preview" src={artworkDataUrl} alt={collectibleTitle||collectionName}/><span>{artworkFileName}</span></div>}
        <label className="ecosystem-full">{t.collectibleDescription}<textarea rows={3} maxLength={1200} value={collectibleDescription} onChange={e=>setCollectibleDescription(e.target.value)} placeholder={t.collectibleDescriptionHint}/></label>
        <label className="ecosystem-full artwork-rights"><input type="checkbox" checked={rightsConfirmed} onChange={e=>setRightsConfirmed(e.target.checked)}/><span>{t.rightsConfirm}</span></label>
        <button className="button button-primary" type="submit" >{t.createCollectible}</button>
      </form>
      <form className="ecosystem-form" onSubmit={addEvidence}>
        <h3>{t.evidence}</h3>
        <label className="ecosystem-full">{t.linkedVehicle}<select value={evidenceVehicleId} onChange={e=>setEvidenceVehicleId(e.target.value)}><option value="">{t.noVehicle}</option>{vehicles.map(v=><option key={v.id} value={v.id}>{v.year} {v.make} {v.model}</option>)}</select></label>
        <label>{t.evidenceKind}<select value={evidenceKind} onChange={e=>setEvidenceKind(e.target.value as LocalEvidenceKind)}>
          <option value="invoice_reference">{language==='tr'?'Fatura / servis kaydı':'Invoice / service record'}</option>
          <option value="inspection_reference">{language==='tr'?'Ekspertiz / inceleme':'Inspection report'}</option>
          <option value="photo_reference">{language==='tr'?'Fotoğraf referansı':'Photo reference'}</option>
          <option value="restoration_reference">{language==='tr'?'Restorasyon kaydı':'Restoration record'}</option>
          <option value="ownership_reference">{language==='tr'?'Mülkiyet belgesi referansı':'Ownership document reference'}</option>
          <option value="other_reference">{language==='tr'?'Diğer':'Other'}</option>
        </select></label>
        <label>{t.evidenceSource}<input maxLength={100} value={evidenceSource} onChange={e=>setEvidenceSource(e.target.value)} placeholder={language==='tr'?'Örn. fatura ref. 2026-014':'e.g. invoice ref. 2026-014'}/></label>
        <label className="ecosystem-full">{t.evidenceDescription}<textarea rows={3} maxLength={800} value={evidenceDescription} onChange={e=>setEvidenceDescription(e.target.value)} placeholder={language==='tr'?'Örn. aracın bakım geçmişini gösteren servis kaydı.':'e.g. A service record documenting the vehicle maintenance history.'}/></label>
        <button className="button button-primary" type="submit" >{t.createEvidence}</button>
      </form>
    </div>



    {notice&&<p className="ecosystem-notice" role="status">{notice}</p>}
    <section className="collection-gallery" aria-labelledby="collection-gallery-title">
      <div className="ecosystem-records-heading"><div><p className="eyebrow">{t.gallery}</p><h3 id="collection-gallery-title">{t.galleryTitle}</h3></div></div>
      {collectionGroups.size === 0 ? <p className="empty-state">{t.galleryEmpty}</p> : <div className="collection-gallery-grid">
        {[...collectionGroups.entries()].map(([key, items]) => { const first = items[0]; const total = first.editionSize || items.length; const selected = selectedCollectionKey === key; return <article className={`collection-gallery-card${selected ? ' is-selected' : ''}`} key={key}>
          {first.artworkDataUrl ? <img className="collection-gallery-cover" src={first.artworkDataUrl} alt={first.collectionName || first.title + ' cover'}/> : <div className="collection-gallery-cover collection-gallery-placeholder" aria-hidden="true">M</div>}
          <div className="collection-gallery-copy"><span className="collection-gallery-status">{t.chain} · {t.sale}</span><h4>{first.collectionName || first.title}</h4><p>{first.creatorAlias}</p>
            <div className="collection-gallery-meta"><span>{first.category || '—'}</span><span>{items.length} {t.items}</span></div>
            <div className="collection-progress"><span style={{width: Math.min(100, items.length / total * 100) + '%'}}/></div>
            <small>{t.progress}: {items.length} / {total}</small>
            <button type="button" className="collection-open-button" aria-expanded={selected} onClick={() => { setSelectedCollectionKey(selected ? null : key); setSelectedArtworkId(items[0]?.id || null) }}>{selected ? t.closeCollection : t.openCollection}</button>
            <button type="button" className="button button-primary collection-mint-button" onClick={() => setMintCollectible(first)}>{t.mintOnTestnet}</button>
          </div>
        </article> })}
      </div>}
      {selectedCollectionKey && collectionGroups.has(selectedCollectionKey) && (() => { const items = collectionGroups.get(selectedCollectionKey)!; const active = items.find(item => item.id === selectedArtworkId) || items[0]; const collection = items[0]; return <section className="collection-detail" aria-labelledby="collection-detail-title">
        <div className="collection-detail-heading"><div><p className="eyebrow">{t.openCollection}</p><h4 id="collection-detail-title">{collection.collectionName || collection.title}</h4></div><div className="collection-detail-actions"><button type="button" className="collection-open-button" onClick={() => exportCollectionPackage(items)}>{t.exportCollection}</button><button type="button" className="collection-close-button" onClick={() => { setSelectedCollectionKey(null); setSelectedArtworkId(null) }}>{t.closeCollection}</button></div></div>
        <div className="collection-detail-layout">
          <div className="collection-detail-artwork">{active.artworkDataUrl ? <img src={active.artworkDataUrl} alt={active.title}/> : <div className="collection-gallery-placeholder">M</div>}</div>
          <div className="collection-detail-info"><span className="collection-gallery-status">{t.detailTitle} · {t.chain}</span><h5>{active.title}</h5><p>{active.description}</p>
            <button type="button" className="button button-primary collection-mint-button" onClick={() => setMintCollectible(active)}>{t.mintOnTestnet}</button><button type="button" className="collection-open-button" onClick={() => exportArtworkMetadata(active)}>{t.exportMetadata}</button>
            {active.artworkDataUrl && <a className="collection-open-button" href={active.artworkDataUrl} download={active.artworkFileName || 'mavrion-artwork'}>{t.downloadArtwork}</a>}
            <dl><div><dt>{t.creatorLabel}</dt><dd>{active.creatorAlias}</dd></div><div><dt>{t.editionLabel}</dt><dd>{active.editionNumber || '—'} / {active.editionSize || items.length}</dd></div><div><dt>{t.category}</dt><dd>{active.category || '—'}</dd></div><div><dt>{t.vehicleLabel}</dt><dd>{vehicleName(active.linkedVehicleId)}</dd></div><div><dt>{t.rights}</dt><dd>{t.sale}</dd></div></dl>
          </div>
        </div>
        <div className="collection-detail-works" aria-label={t.items}>{items.map(item => <button type="button" className={item.id === active.id ? 'is-active' : ''} key={item.id} onClick={() => setSelectedArtworkId(item.id)}>{item.artworkDataUrl && <img src={item.artworkDataUrl} alt=""/>}<span>{item.editionNumber || '—'}. {item.title}</span></button>)}</div>
      </section> })()}
    </section>

    <section className="studio-integrated-mint" aria-label={language==='tr'?'Stüdyo NFT basım alanı':'Studio NFT minting area'}>
      {mintCollectible && <button type="button" className="collection-open-button" onClick={() => setMintCollectible(null)}>{language==='tr'?'Stüdyo eserlerine dön':'Back to Studio works'}</button>}
      <StudioMintPanel language={language} collectible={mintCollectible} />
    </section>
    <section className="ecosystem-records" aria-labelledby="ecosystem-records-title"><div className="ecosystem-records-heading"><div><p className="eyebrow">{t.records}</p><h3 id="ecosystem-records-title">{drafts.length}</h3></div><div className="ecosystem-backup-actions"><button type="button" className="ecosystem-export" onClick={exportBackup} disabled={!drafts.length}>{t.export}</button><label className="ecosystem-export ecosystem-import">{t.import}<input type="file" accept="application/json,.json" onChange={importBackup}/></label></div></div>
      {!drafts.length?<p className="empty-state">{t.empty}</p>:<div className="ecosystem-record-list">{drafts.map(record=><article className="ecosystem-record" key={record.id}>
        <div className="ecosystem-record-top"><span>{record.recordType==='vehicle_passport'?t.vehicleTag:record.recordType==='digital_collectible'?t.collectibleTag:t.evidenceTag}</span><small>{record.recordType==='evidence_reference'?t.evidencePending:t.status}</small></div>
        <h4>{record.recordType==='vehicle_passport'?record.year+' '+record.make+' '+record.model:record.recordType==='digital_collectible'?record.title:record.sourceLabel}</h4>
        {record.recordType==='digital_collectible'&&record.artworkDataUrl&&<img className="ecosystem-artwork-preview ecosystem-record-artwork" src={record.artworkDataUrl} alt={record.title}/>}
        <p>{record.description}</p>
        {record.recordType==='digital_collectible'&&<div className="ecosystem-record-meta"><span>{t.collectionName}: {record.collectionName||record.title}</span><span>{t.alias}: {record.creatorAlias}</span><span>{t.editionSize}: {record.editionNumber||'—'} / {record.editionSize||'—'}</span><span>{t.linkVehicle}: {vehicleName(record.linkedVehicleId)}</span><span>{t.rights}</span><span>{t.chain}</span><span>{t.sale}</span></div>}
        {record.recordType==='vehicle_passport'&&<div className="ecosystem-record-meta"><span>{record.region||'—'}</span><span>{t.noEvidence}</span></div>}
        {record.recordType==='evidence_reference'&&<div className="ecosystem-record-meta"><span>{t.linkVehicle}: {vehicleName(record.linkedVehicleId)}</span><span>{record.kind}</span><span>{record.verificationStatus}</span></div>}
        <button type="button" onClick={()=>deleteRecord(record)}>{t.delete}</button>
      </article>)}</div>}
    </section>
    <aside className="rwa-boundary"><h3>{t.rwaTitle}</h3><p>{t.rwaText}</p></aside><p className="ecosystem-privacy">{t.privacy}</p>
  </section>
}
