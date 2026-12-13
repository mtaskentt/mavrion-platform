import { useEffect, useState, type FormEvent } from 'react'

type Language = 'en' | 'tr'
type Interest = 'vehicles' | 'restoration' | 'digital_art' | 'events' | 'history'

type CollectorProfile = {
  alias: string
  region: string
  interests: Interest[]
}

const STORAGE_KEY = 'mavrion-classic-collector-profile-v1'
const interestOptions: Record<Language, { id: Interest; label: string }[]> = {
  en: [
    { id: 'vehicles', label: 'Classic vehicles' },
    { id: 'restoration', label: 'Restoration' },
    { id: 'digital_art', label: 'Digital collectibles' },
    { id: 'events', label: 'Shows & events' },
    { id: 'history', label: 'Automotive history' },
  ],
  tr: [
    { id: 'vehicles', label: 'Klasik otomobiller' },
    { id: 'restoration', label: 'Restorasyon' },
    { id: 'digital_art', label: 'Dijital koleksiyonlar' },
    { id: 'events', label: 'Fuarlar ve etkinlikler' },
    { id: 'history', label: 'Otomotiv tarihi' },
  ],
}

const emptyProfile: CollectorProfile = { alias: '', region: '', interests: [] }

function loadProfile(): CollectorProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyProfile
    const value: unknown = JSON.parse(raw)
    if (!value || typeof value !== 'object') return emptyProfile
    const data = value as Record<string, unknown>
    const valid = new Set<Interest>(['vehicles', 'restoration', 'digital_art', 'events', 'history'])
    return {
      alias: typeof data.alias === 'string' ? data.alias.slice(0, 32) : '',
      region: typeof data.region === 'string' ? data.region.slice(0, 40) : '',
      interests: Array.isArray(data.interests)
        ? [...new Set(data.interests.filter((item): item is Interest => typeof item === 'string' && valid.has(item as Interest)))]
        : [],
    }
  } catch {
    return emptyProfile
  }
}

const words = {
  en: {
    eyebrow: 'GLOBAL COLLECTORS NETWORK',
    title: 'Your place in the classic-car community.',
    intro: 'Create a private collector profile draft and choose the parts of automotive culture that interest you.',
    alias: 'Collector alias',
    aliasHint: 'Choose a display name',
    region: 'Region (optional)',
    regionHint: 'Country or broad region only',
    interests: 'Your interests',
    save: 'Save profile on this device',
    saved: 'Profile draft saved on this device.',
    privacy: 'This is a private local profile draft. It is not published, searchable or connected to other collectors. Do not enter your full name, address or contact details.',
    empty: 'Your collector profile has not been set up yet.',
    local: 'LOCAL PROFILE · PRIVATE DRAFT',
  },
  tr: {
    eyebrow: 'KÜRESEL KOLEKSİYONER AĞI',
    title: 'Klasik otomobil topluluğundaki yerin.',
    intro: 'Özel koleksiyoner profil taslağını oluştur ve otomobil kültüründe ilgilendiğin alanları seç.',
    alias: 'Koleksiyoner takma adı',
    aliasHint: 'Görünecek bir ad seç',
    region: 'Bölge (isteğe bağlı)',
    regionHint: 'Yalnızca ülke veya genel bölge',
    interests: 'İlgi alanların',
    save: 'Profili bu cihaza kaydet',
    saved: 'Profil taslağı bu cihaza kaydedildi.',
    privacy: 'Bu, cihazında tutulan özel bir profil taslağıdır. Yayımlanmaz, aramalarda görünmez ve diğer koleksiyonerlerle bağlantı kurmaz. Tam adını, adresini veya iletişim bilgilerini girme.',
    empty: 'Koleksiyoner profilin henüz oluşturulmadı.',
    local: 'YEREL PROFİL · ÖZEL TASLAK',
  },
}

export function CollectorProfileDraft({ language }: { language: Language }) {
  const t = words[language]
  const [profile, setProfile] = useState<CollectorProfile>(loadProfile)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setSaved(false)
  }, [profile])

  function toggleInterest(id: Interest) {
    setProfile(current => ({
      ...current,
      interests: current.interests.includes(id)
        ? current.interests.filter(item => item !== id)
        : [...current.interests, id],
    }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  return (
    <section className="collector-profile section-wrap" id="collectors" aria-labelledby="collector-profile-title">
      <div className="collector-profile-heading">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 id="collector-profile-title">{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <span>{t.local}</span>
      </div>
      <form className="collector-profile-form" onSubmit={handleSubmit}>
        <label>{t.alias}
          <input value={profile.alias} maxLength={32} onChange={event => setProfile(current => ({ ...current, alias: event.target.value }))} placeholder={t.aliasHint} />
        </label>
        <label>{t.region}
          <input value={profile.region} maxLength={40} onChange={event => setProfile(current => ({ ...current, region: event.target.value }))} placeholder={t.regionHint} />
        </label>
        <fieldset>
          <legend>{t.interests}</legend>
          <div className="collector-interest-grid">
            {interestOptions[language].map(option => (
              <label className="collector-interest" key={option.id}>
                <input type="checkbox" checked={profile.interests.includes(option.id)} onChange={() => toggleInterest(option.id)} />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button className="button button-primary" type="submit">{t.save}</button>
        {saved && <p className="collector-saved" role="status">{t.saved}</p>}
      </form>
      <p className="collector-privacy">{t.privacy}</p>
    </section>
  )
}
