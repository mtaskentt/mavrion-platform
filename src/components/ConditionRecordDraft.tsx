import { useState, type FormEvent } from 'react'

type Language = 'en' | 'tr'
type Category = 'bodywork' | 'paint' | 'design' | 'mechanical' | 'interior'
type DraftRecord = { id: number; category: Category; date: string; area: string; details: string; evidence: string }

const copy = {
  en: {
    title: 'Add a condition record',
    intro: 'Create a local draft for a vehicle history entry. Nothing is uploaded or shared.',
    category: 'Record category',
    date: 'Work / observation date',
    area: 'Affected area or component',
    areaHint: 'e.g. left front wing, dashboard',
    details: 'What was observed or done?',
    detailsHint: 'Describe the condition or work. Separate facts from estimates.',
    evidence: 'Evidence reference (optional)',
    evidenceHint: 'e.g. invoice number, photo filename, inspection report',
    add: 'Add draft record',
    list: 'Draft records on this screen',
    export: 'Download drafts as JSON',
    exportEmpty: 'Add at least one draft before exporting.',
    empty: 'No draft records added yet.',
    draft: 'LOCAL DRAFT · NOT VERIFIED',
    remove: 'Remove',
    categories: { bodywork: 'Bodywork & structure', paint: 'Paint & finish', design: 'Design & exterior details', mechanical: 'Engine & mechanics', interior: 'Interior & cabin' },
    privacy: 'Do not enter full VINs, home addresses, identity details or private document contents. This prototype does not save drafts to an account or server.',
  },
  tr: {
    title: 'Araç durum kaydı ekle',
    intro: 'Araç geçmişine eklenecek bir taslak oluştur. Hiçbir bilgi yüklenmez veya paylaşılmaz.',
    category: 'Kayıt kategorisi',
    date: 'İşlem / gözlem tarihi',
    area: 'Etkilenen alan veya parça',
    areaHint: 'Örn. sol ön çamurluk, gösterge paneli',
    details: 'Ne gözlemlendi veya hangi işlem yapıldı?',
    detailsHint: 'Durumu ya da işlemi anlat. Kesin bilgileri tahminlerden ayır.',
    evidence: 'Kanıt referansı (isteğe bağlı)',
    evidenceHint: 'Örn. fatura numarası, fotoğraf dosya adı, ekspertiz raporu',
    add: 'Taslak kaydı ekle',
    list: 'Bu ekrandaki taslak kayıtlar',
    export: 'Taslakları JSON olarak indir',
    exportEmpty: 'Dışa aktarmadan önce en az bir taslak ekleyin.',
    empty: 'Henüz taslak kayıt eklenmedi.',
    draft: 'YEREL TASLAK · DOĞRULANMADI',
    remove: 'Kaldır',
    categories: { bodywork: 'Kaporta ve gövde', paint: 'Boya ve yüzey', design: 'Tasarım ve dış detaylar', mechanical: 'Motor ve mekanik', interior: 'İç mekân ve döşeme' },
    privacy: 'Tam VIN/şasi numarası, ev adresi, kimlik bilgisi veya özel belge içeriği girmeyin. Bu prototip taslakları hesaba veya sunucuya kaydetmez.',
  },
} satisfies Record<Language, {
  title: string; intro: string; category: string; date: string; area: string; areaHint: string; details: string; detailsHint: string; evidence: string; evidenceHint: string; add: string; list: string; export: string; exportEmpty: string; empty: string; draft: string; remove: string; categories: Record<Category, string>; privacy: string
}>

export function ConditionRecordDraft({ language }: { language: Language }) {
  const t = copy[language]
  const [category, setCategory] = useState<Category>('bodywork')
  const [date, setDate] = useState('')
  const [area, setArea] = useState('')
  const [details, setDetails] = useState('')
  const [evidence, setEvidence] = useState('')
  const [records, setRecords] = useState<DraftRecord[]>([])
  const [nextId, setNextId] = useState(1)

  function handleExport() {
    if (records.length === 0) {
      window.alert(t.exportEmpty)
      return
    }
    const payload = {
      format: 'mavrion-classic-condition-draft',
      version: 1,
      exportedAt: new Date().toISOString(),
      status: 'local_draft_not_verified',
      records,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'mavrion-classic-condition-drafts.json'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setRecords(current => [...current, { id: nextId, category, date, area: area.trim(), details: details.trim(), evidence: evidence.trim() }])
    setNextId(value => value + 1)
    setDate('')
    setArea('')
    setDetails('')
    setEvidence('')
  }

  return (
    <section className="condition-draft-panel" aria-labelledby="condition-draft-title">
      <div className="condition-draft-heading">
        <div>
          <h3 id="condition-draft-title">{t.title}</h3>
          <p>{t.intro}</p>
        </div>
        <span>{t.draft}</span>
      </div>
      <form className="condition-draft-form" onSubmit={handleSubmit}>
        <label>{t.category}
          <select value={category} onChange={event => setCategory(event.target.value as Category)}>
            {(Object.keys(t.categories) as Category[]).map(key => <option value={key} key={key}>{t.categories[key]}</option>)}
          </select>
        </label>
        <label>{t.date}
          <input type="date" value={date} onChange={event => setDate(event.target.value)} />
        </label>
        <label>{t.area}
          <input required maxLength={100} value={area} onChange={event => setArea(event.target.value)} placeholder={t.areaHint} />
        </label>
        <label className="condition-draft-full">{t.details}
          <textarea required maxLength={1200} rows={4} value={details} onChange={event => setDetails(event.target.value)} placeholder={t.detailsHint} />
        </label>
        <label className="condition-draft-full">{t.evidence}
          <input maxLength={160} value={evidence} onChange={event => setEvidence(event.target.value)} placeholder={t.evidenceHint} />
        </label>
        <button className="condition-draft-submit" type="submit">{t.add}</button>
      </form>
      <div className="condition-draft-records">
        <div className="condition-draft-list-heading">
          <h4>{t.list} ({records.length})</h4>
          <button type="button" onClick={handleExport} disabled={records.length === 0}>{t.export}</button>
        </div>
        {records.length === 0 ? <p className="condition-draft-empty">{t.empty}</p> : records.map(record => (
          <article className="condition-draft-record" key={record.id}>
            <div><strong>{t.categories[record.category]}</strong><span>{record.date || '—'} · {t.draft}</span></div>
            <p><b>{record.area}</b> — {record.details}</p>
            {record.evidence && <small>{t.evidence}: {record.evidence}</small>}
            <button type="button" onClick={() => setRecords(current => current.filter(item => item.id !== record.id))}>{t.remove}</button>
          </article>
        ))}
      </div>
      <p className="condition-draft-privacy">{t.privacy}</p>
    </section>
  )
}
