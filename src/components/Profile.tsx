import { useEffect, useState } from 'react'
import { useWalletSession } from '../contexts/WalletSessionContext'

type Language = 'en' | 'tr'
const API_BASE = ((import.meta as ImportMeta & { env?: { VITE_API_BASE_URL?: string } }).env?.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
const copy = {
  tr: {
    eyebrow:'MAVRION CLASSIC · ÜYELİK',title:'Profilim',intro:'MAVRION CLASSIC topluluğundaki profil alanın.',
    connectTrust:'Trust Wallet bağla',connectTron:'TronLink bağla',disconnect:'Cüzdan bağlantısını kes',wallet:'Bağlı cüzdan',
    signIn:'Cüzdan imzasıyla üyeliği doğrula',signedIn:'Üyelik doğrulandı',role:'Üyelik türü',alias:'Kullanıcı adı',bio:'Kısa biyografi',region:'Ülke / bölge',
    save:'Profili güvenli sunucuya kaydet',private:'Özel profil',public:'Herkese açık profil',interests:'İlgi alanları',
    connectFirst:'Önce cüzdanını bağla.',pending:'Cüzdan bağlantısı tek başına üyelik değildir. İmzala düğmesi sunucunun tek kullanımlık mesajını doğrular.',
    local:'Sunucu henüz kurulmadıysa üyelik doğrulaması ve profil kaydı çalışmaz. Taslak bilgilerini gerçek sunucu devreye alınana kadar yayımlamayacağız.',
    busy:'İşleniyor…',saved:'Profil sunucuya kaydedildi.',error:'İşlem tamamlanamadı.',
    choices:['Klasik otomobiller','Restorasyon','Dijital koleksiyonlar','Fuarlar ve etkinlikler','Otomotiv tarihi'],
  },
  en: {
    eyebrow:'MAVRION CLASSIC · MEMBERSHIP',title:'My Profile',intro:'Your profile space in the MAVRION CLASSIC community.',
    connectTrust:'Connect Trust Wallet',connectTron:'Connect TronLink',disconnect:'Disconnect wallet',wallet:'Connected wallet',
    signIn:'Verify membership with wallet signature',signedIn:'Membership verified',role:'Membership role',alias:'Username',bio:'Short bio',region:'Country / region',
    save:'Save profile to secure server',private:'Private profile',public:'Public profile',interests:'Interests',
    connectFirst:'Connect your wallet first.',pending:'Connecting a wallet is not membership. Verify membership asks the wallet to sign a one-time server challenge.',
    local:'If the API server is not deployed yet, membership verification and profile saving will not work. Your draft will not be published until the real server is online.',
    busy:'Working…',saved:'Profile saved to the server.',error:'The operation could not be completed.',
    choices:['Classic cars','Restoration','Digital collectibles','Shows & events','Automotive history'],
  },
}
const interestIds = ['vehicles','restoration','digital_art','events','history']
export function Profile({ language }: { language: Language }) {
  const t=copy[language]
  const {wallet,connecting,authenticated,memberRole,connectTrust,connectTronLink,signIn,disconnect,saveMemberProfile}=useWalletSession()
  const [alias,setAlias]=useState('')
  const [bio,setBio]=useState('')
  const [region,setRegion]=useState('')
  const [interests,setInterests]=useState<string[]>([])
  const [visibility,setVisibility]=useState<'private'|'public'>('private')
  const [busy,setBusy]=useState(false)
  const [message,setMessage]=useState('')
  const [error,setError]=useState('')

  useEffect(() => {
    let active = true
    if (!authenticated) return () => { active = false }
    fetch(API_BASE + '/v1/me', { credentials:'include' })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (!active || !data?.profile) return
        setAlias(typeof data.profile.alias === 'string' ? data.profile.alias : '')
        setBio(typeof data.profile.bio === 'string' ? data.profile.bio : '')
        setRegion(typeof data.profile.region === 'string' ? data.profile.region : '')
        setInterests(Array.isArray(data.profile.interests) ? data.profile.interests : [])
        setVisibility(data.profile.visibility === 'public' ? 'public' : 'private')
      })
      .catch(() => { if (active) setError('Profil bilgisi sunucudan alınamadı.') })
    return () => { active = false }
  }, [authenticated])

  async function verify() {
    setBusy(true);setError('');setMessage('')
    try { await signIn();setMessage(t.signedIn) }
    catch(cause){setError(cause instanceof Error?cause.message:t.error)}
    finally{setBusy(false)}
  }
  async function save() {
    setBusy(true);setError('');setMessage('')
    try { await saveMemberProfile({alias,bio,region,interests,visibility});setMessage(t.saved) }
    catch(cause){setError(cause instanceof Error?cause.message:t.error)}
    finally{setBusy(false)}
  }
  function toggleInterest(id:string){setInterests(current=>current.includes(id)?current.filter(x=>x!==id):[...current,id])}

  return <section className="mavrion-profile-page">
    <header className="mavrion-profile-heading"><p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p>{t.intro}</p></header>
    <section className="mavrion-profile-wallet">
      <div className="marketplace-wallet-actions">
        <button className="button button-primary" disabled={busy||connecting} onClick={()=>void connectTrust().catch(e=>setError(e instanceof Error?e.message:String(e)))}>{t.connectTrust}</button>
        <button className="button button-quiet" disabled={busy||connecting} onClick={()=>void connectTronLink().catch(e=>setError(e instanceof Error?e.message:String(e)))}>{t.connectTron}</button>
        {wallet&&<button className="button button-quiet" disabled={busy||connecting} onClick={()=>void disconnect()}>{t.disconnect}</button>}
      </div>
      {wallet&&<p className="marketplace-wallet">{t.wallet}: {wallet}</p>}
      {wallet&&!authenticated&&<button className="button button-primary" disabled={busy} onClick={()=>void verify()}>{busy?t.busy:t.signIn}</button>}
      {authenticated&&<p className="marketplace-notice" role="status">{t.signedIn} · {t.role}: {memberRole}</p>}
      <p className="marketplace-help">{t.pending}</p>
    </section>
    <section className="mavrion-profile-form">
      <label>{t.alias}<input value={alias} maxLength={32} onChange={e=>setAlias(e.target.value)} autoComplete="nickname"/></label>
      <label>{t.bio}<textarea value={bio} maxLength={240} rows={3} onChange={e=>setBio(e.target.value)}/></label>
      <label>{t.region}<input value={region} maxLength={40} onChange={e=>setRegion(e.target.value)} autoComplete="off"/></label>
      <fieldset><legend>{t.interests}</legend><div className="mavrion-profile-interests">{t.choices.map((label,i)=><label key={interestIds[i]}><input type="checkbox" checked={interests.includes(interestIds[i])} onChange={()=>toggleInterest(interestIds[i])}/>{label}</label>)}</div></fieldset>
      <fieldset><legend>{language==='tr'?'Görünürlük':'Visibility'}</legend>
        <label><input type="radio" name="profile-visibility" checked={visibility==='private'} onChange={()=>setVisibility('private')}/>{t.private}</label>
        <label><input type="radio" name="profile-visibility" checked={visibility==='public'} onChange={()=>setVisibility('public')}/>{t.public}</label>
      </fieldset>
      <button className="button button-primary" disabled={!authenticated||busy} onClick={()=>void save()}>{busy?t.busy:t.save}</button>
      {message&&<p className="marketplace-notice" role="status">{message}</p>}
      {error&&<p className="testnet-error" role="alert">{error}</p>}
    </section>
    <p className="mavrion-profile-note">{t.local}</p>
  </section>
}
