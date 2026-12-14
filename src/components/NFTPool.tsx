import { useEffect, useMemo, useState } from 'react'
import { TronWeb } from 'tronweb'
import { useWalletSession } from '../contexts/WalletSessionContext'

type Language = 'tr' | 'en'
type NFTItem = { id: string; uri: string; name: string; description: string; image: string }
type RecentMint = { contract: string; tokenId: string; txId: string; mintedAt: string }
const NODE = 'https://api.shasta.trongrid.io'
const EXPLORER = 'https://shasta.tronscan.org'
const ABI = [
  { constant: true, inputs: [], name: 'nextTokenId', outputs: [{ name: '', type: 'uint256' }], type: 'function' },
  { constant: true, inputs: [{ name: 'tokenId', type: 'uint256' }], name: 'ownerOf', outputs: [{ name: '', type: 'address' }], type: 'function' },
  { constant: true, inputs: [{ name: 'tokenId', type: 'uint256' }], name: 'tokenURI', outputs: [{ name: '', type: 'string' }], type: 'function' },
  { constant: false, inputs: [{ name: 'from', type: 'address' }, { name: 'to', type: 'address' }, { name: 'tokenId', type: 'uint256' }], name: 'safeTransferFrom', outputs: [], type: 'function' },
]
const words = {
  tr: { eyebrow: 'MAVRION CLASSIC · CÜZDAN', title: 'NFT Havuzum', intro: 'Bağlı cüzdanın MAVRION CLASSIC koleksiyon sözleşmesinde sahip olduğu NFT’leri görüntüle. NFT’lerin sahibi cüzdanındır; MAVRION varlıklarını saklamaz.', trust: 'Trust Wallet bağla', tronlink: 'TronLink bağla', disconnect: 'Bağlantıyı kes', wallet: 'Bağlı cüzdan', contract: 'NFT koleksiyon sözleşme adresi', scan: 'NFT’lerimi tara', empty: 'Bu sözleşmede bağlı cüzdana ait NFT bulunamadı.', connectFirst: 'Önce cüzdanını bağla.', badContract: 'Geçerli bir Shasta NFT sözleşme adresi gir.', refresh: 'Tarama tamamlandı.', scanning: 'Zincir taranıyor…', add: 'Koleksiyonuma ekle', remove: 'Koleksiyonumdan çıkar', saved: 'Kişisel koleksiyonuna kaydedildi.', to: 'Alıcı cüzdan adresi', transfer: 'Cüzdana gönder', sent: 'Transfer zincirde onaylandı:', limit: 'Bu sözleşmede 500’den fazla token var. Güvenli tarama sınırı nedeniyle ilk 500 token kontrol edildi.', note: 'Sınır: Yalnızca girilen tek MAVRION CLASSIC Shasta sözleşmesi taranır; bu, tüm cüzdan NFT’lerini gösteren evrensel bir tarayıcı değildir. Kişisel koleksiyon seçimi yalnızca bu cihazda saklanır.', collectors: 'Koleksiyoncular', market: 'Pazar Yeri', explorer: 'TRONSCAN’de aç', share: 'Toplulukta paylaş', sell: 'Satışa çıkar', failed: 'İşlem başarısız.' },
  en: { eyebrow: 'MAVRION CLASSIC · WALLET', title: 'My NFT Pool', intro: 'View NFTs owned by your connected wallet in the MAVRION CLASSIC collection contract. Your wallet remains the owner; MAVRION does not custody assets.', trust: 'Connect Trust Wallet', tronlink: 'Connect TronLink', disconnect: 'Disconnect', wallet: 'Connected wallet', contract: 'NFT collection contract address', scan: 'Scan my NFTs', empty: 'No NFTs owned by this wallet were found in this contract.', connectFirst: 'Connect your wallet first.', badContract: 'Enter a valid Shasta NFT contract address.', refresh: 'Scan complete.', scanning: 'Scanning the chain…', add: 'Add to my collection', remove: 'Remove from my collection', saved: 'Saved to your personal collection.', to: 'Recipient wallet address', transfer: 'Send to wallet', sent: 'Transfer confirmed on-chain:', limit: 'This contract has over 500 tokens. Only the first 500 were checked for safe scanning.', note: 'Scope: Only the single MAVRION CLASSIC Shasta contract entered here is scanned; this is not a universal wallet NFT index. Personal collection selections are stored on this device only.', collectors: 'Collectors', market: 'Marketplace', explorer: 'Open in TRONSCAN', share: 'Share with Collectors', sell: 'List for sale', failed: 'Transaction failed.' },
}
export function NFTPool({ language, onOpenMarketplace, onOpenCollectors }: { language: Language; onOpenMarketplace: () => void; onOpenCollectors: () => void }) {
  const t = words[language]
  const tw = useMemo(() => new TronWeb({ fullHost: NODE }), [])
  const { adapter, wallet, connectTrust, connectTronLink, disconnect } = useWalletSession()
  const [contractAddress, setContractAddress] = useState(() => { try { return localStorage.getItem('mavrion-classic-shasta-contract') || '' } catch { return '' } })
  const [items, setItems] = useState<NFTItem[]>([])
  const [recentMints, setRecentMints] = useState<RecentMint[]>([])
  const [saved, setSaved] = useState<string[]>([])
  const [recipient, setRecipient] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  async function scan() {
    if (!wallet) { setError(t.connectFirst); return }
    if (!TronWeb.isAddress(contractAddress)) { setError(t.badContract); return }
    setBusy(true); setError(''); setMessage(t.scanning); setItems([])
    try {
      const nft = await tw.contract(ABI as any, contractAddress)
      const count = Number(await nft.nextTokenId().call())
      if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid token count.')
      const end = Math.min(count, 500)
      const found: NFTItem[] = []
      const expected = tw.address.toHex(wallet).toLowerCase()
      for (let id = 0; id < end; id++) {
        try {
          const owner = tw.address.toHex(await nft.ownerOf(id).call()).toLowerCase()
          if (owner !== expected) continue
          const uri = String(await nft.tokenURI(id).call())
          let name = 'MAVRION CLASSIC NFT', description = '', image = ''
          if (uri.startsWith('https://')) {
            try { const response = await fetch(uri); if (response.ok) { const meta = await response.json(); if (typeof meta.name === 'string') name = meta.name; if (typeof meta.description === 'string') description = meta.description; if (typeof meta.image === 'string' && meta.image.startsWith('https://')) image = meta.image } } catch {}
          }
          found.push({ id: String(id), uri, name, description, image })
        } catch {}
      }
      setItems(found)
      setMessage(count > 500 ? t.limit : t.refresh)
    } catch (e) { setError(e instanceof Error ? e.message : String(e)); setMessage('') }
    finally { setBusy(false) }
  }
  function openCommunity(item: NFTItem) { try { localStorage.setItem('mavrion-classic-pending-nft-contract', contractAddress); localStorage.setItem('mavrion-classic-pending-nft-token', item.id) } catch {} onOpenCollectors() }
  function openMarket(item: NFTItem) { try { localStorage.setItem('mavrion-classic-pending-nft-contract', contractAddress); localStorage.setItem('mavrion-classic-pending-nft-token', item.id) } catch {} onOpenMarketplace() }
  function collectionKey(id: string) { return contractAddress + ':' + id }
  function toggleSaved(id: string) {
    if (!wallet) return
    const key = collectionKey(id)
    const next = saved.includes(key) ? saved.filter(x => x !== key) : [...saved, key]
    setSaved(next)
    try { localStorage.setItem('mavrion-classic-my-collection-v1:' + wallet.toLowerCase(), JSON.stringify(next)) } catch {}
    setMessage(t.saved)
  }
  async function transfer(item: NFTItem) {
    if (!adapter || !wallet) { setError(t.connectFirst); return }
    if (!TronWeb.isAddress(recipient)) { setError(t.badContract); return }
    setBusy(true); setError(''); setMessage('')
    try {
      const tx = await tw.transactionBuilder.triggerSmartContract(contractAddress, 'safeTransferFrom(address,address,uint256)', { feeLimit: 100000000, callValue: 0 }, [{ type: 'address', value: wallet }, { type: 'address', value: recipient }, { type: 'uint256', value: item.id }], wallet)
      if (!tx.result?.result || !tx.transaction) throw new Error('Could not prepare transfer transaction.')
      const signed = await adapter.signTransaction(tx.transaction)
      const txId = signed.txID || tx.transaction.txID
      if (!txId) throw new Error('Wallet did not return a transaction ID.')
      const sent = await tw.trx.sendRawTransaction(signed)
      if (!sent.result) throw new Error('Shasta rejected transaction.')
      let confirmed = false
      for (let i = 0; i < 60; i++) {
        const receipt = await tw.trx.getTransactionInfo(txId)
        if (receipt?.id) { if (receipt.result === 'FAILED' || receipt.receipt?.result !== 'SUCCESS') throw new Error(t.failed); confirmed = true; break }
        await new Promise(resolve => setTimeout(resolve, 1000))
      }
      if (!confirmed) throw new Error('Transaction confirmation timed out.')
      setMessage(t.sent + ' ' + txId)
      await scan()
    } catch (e) { setError(e instanceof Error ? e.message : String(e)) }
    finally { setBusy(false) }
  }
  useEffect(() => {
    if (!wallet) { setRecentMints([]); return }
    try {
      const raw = JSON.parse(localStorage.getItem('mavrion-classic-recent-mints-v1:' + wallet.toLowerCase()) || '[]')
      setRecentMints(Array.isArray(raw) ? raw.filter((item): item is RecentMint => item && typeof item.contract === 'string' && typeof item.tokenId === 'string' && typeof item.txId === 'string' && typeof item.mintedAt === 'string') : [])
    } catch { setRecentMints([]) }
  }, [wallet])

  useEffect(() => {
    if (wallet && TronWeb.isAddress(contractAddress)) void scan()
  }, [wallet, contractAddress])

  return <section className="nft-pool-page">
    <header className="nft-pool-heading"><p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p>{t.intro}</p></header>
    <div className="nft-pool-panel">
      <div className="marketplace-wallet-actions">
        <button className="button button-primary" disabled={busy} onClick={() => void connectTrust().then(nextWallet => { setItems([]); try { setSaved(JSON.parse(localStorage.getItem('mavrion-classic-my-collection-v1:' + nextWallet.toLowerCase()) || '[]') as string[]) } catch { setSaved([]) } }).catch(e => setError(e instanceof Error ? e.message : String(e)))}>{t.trust}</button>
        <button className="button button-quiet" disabled={busy} onClick={() => void connectTronLink().then(nextWallet => { setItems([]); try { setSaved(JSON.parse(localStorage.getItem('mavrion-classic-my-collection-v1:' + nextWallet.toLowerCase()) || '[]') as string[]) } catch { setSaved([]) } }).catch(e => setError(e instanceof Error ? e.message : String(e)))}>{t.tronlink}</button>
        {adapter && <button className="button button-quiet" disabled={busy} onClick={() => { void disconnect(); setItems([]) }}>{t.disconnect}</button>}
      </div>
      {wallet && <p className="marketplace-wallet">{t.wallet}: {wallet}</p>}
      <label>{t.contract}<input value={contractAddress} onChange={e => { setContractAddress(e.target.value.trim()); setItems([]); setMessage(''); try { localStorage.setItem('mavrion-classic-shasta-contract', e.target.value.trim()) } catch {} }} placeholder="T…"/></label>
      <button className="button button-primary" disabled={busy || !wallet} onClick={() => void scan()}>{busy ? t.scanning : t.scan}</button>
      <p className="marketplace-help">{t.note}</p>
    </div>
    {message && <p className="marketplace-notice" role="status">{message}</p>}
    {error && <p className="testnet-error" role="alert">{error}</p>}
    {recentMints.length > 0 && <section className="marketplace-section nft-pool-recent-mints"><div className="marketplace-section-heading"><h2>{language === 'tr' ? 'Son basılan NFT’ler' : 'Recently minted NFTs'}</h2><span>{recentMints.length}</span></div>{recentMints.slice(0, 5).map(item => <article className="founder-offer-row" key={item.contract + ':' + item.tokenId}><div><strong>{language === 'tr' ? 'NFT' : 'NFT'} #{item.tokenId}</strong><p>{item.contract}</p><small>{new Date(item.mintedAt).toLocaleString(language === 'tr' ? 'tr-TR' : 'en-US')}</small></div><a href={EXPLORER + '/#/transaction/' + item.txId} target="_blank" rel="noreferrer">{language === 'tr' ? 'Mint işlemini görüntüle' : 'View mint transaction'} ↗</a></article>)}</section>}
    <section className="marketplace-section"><div className="marketplace-section-heading"><h2>{language === 'tr' ? 'Cüzdanımdaki NFT’ler' : 'NFTs in my wallet'}</h2><span>{items.length}</span></div>
      {!items.length ? <p className="marketplace-empty">{t.empty}</p> : <div className="marketplace-grid">{items.map(item => <article className="marketplace-card" key={item.id}>{item.image ? <img src={item.image} alt={item.name}/> : <div className="marketplace-art-placeholder">M</div>}<div className="marketplace-card-copy"><span className="marketplace-card-status">SHASTA · ON-CHAIN OWNER</span><h3>{item.name}</h3><p>{item.description || 'Token ID: ' + item.id}</p><dl><div><dt>Token ID</dt><dd>{item.id}</dd></div><div><dt>{language === 'tr' ? 'Sahiplik' : 'Ownership'}</dt><dd>{wallet.slice(0, 8)}…{wallet.slice(-5)}</dd></div></dl><div className="marketplace-card-actions"><button className="button button-quiet" disabled={busy} onClick={() => toggleSaved(item.id)}>{saved.includes(collectionKey(item.id)) ? t.remove : t.add}</button><button className="button button-quiet" disabled={busy} onClick={() => openCommunity(item)}>{t.share}</button><button className="button button-quiet" disabled={busy} onClick={() => openMarket(item)}>{t.sell}</button><a href={EXPLORER + '/#/contract/' + contractAddress} target="_blank" rel="noreferrer">{t.explorer}</a></div><label>{t.to}<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="T…"/></label><button className="button button-primary" disabled={busy} onClick={() => void transfer(item)}>{t.transfer}</button></div></article>)}</div>}
    </section>
    <div className="marketplace-actions"><button className="button button-quiet" onClick={onOpenCollectors}>{t.collectors}</button><button className="button button-quiet" onClick={onOpenMarketplace}>{t.market}</button></div>
  </section>
}
