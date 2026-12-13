import { useMemo, useState } from 'react'
import { TronWeb } from 'tronweb'
import { TrustAdapter, TronLinkAdapter } from '@tronweb3/tronwallet-adapters'

type Language = 'en' | 'tr'
type Adapter = InstanceType<typeof TrustAdapter> | InstanceType<typeof TronLinkAdapter>
type OwnedNft = { tokenId: string; name: string; description: string; image: string; uri: string; saved: boolean }
const NODE = 'https://api.shasta.trongrid.io'
const EXPLORER = 'https://shasta.tronscan.org'
const ABI = [
  { constant: true, inputs: [], name: 'nextTokenId', outputs: [{ name: '', type: 'uint256' }], type: 'function' },
  { constant: true, inputs: [{ name: 'tokenId', type: 'uint256' }], name: 'ownerOf', outputs: [{ name: '', type: 'address' }], type: 'function' },
  { constant: true, inputs: [{ name: 'tokenId', type: 'uint256' }], name: 'tokenURI', outputs: [{ name: '', type: 'string' }], type: 'function' },
  { inputs: [{ name: 'from', type: 'address' }, { name: 'to', type: 'address' }, { name: 'tokenId', type: 'uint256' }], name: 'safeTransferFrom', outputs: [], stateMutability: 'nonpayable', type: 'function' },
]
const words = {
  tr: { eyebrow: 'KİŞİSEL NFT ENVANTERİ', title: 'NFT Havuzum', intro: 'Bağladığın cüzdanın Shasta test ağındaki MAVRION CLASSIC NFT’lerini görüntüle. NFT’lerin gerçek sahibi cüzdanındır; MAVRION varlıklarını saklamaz.', connect: 'Trust Wallet bağla', tronlink: 'TronLink bağla', disconnect: 'Bağlantıyı kes', wallet: 'Bağlı cüzdan', contract: 'NFT koleksiyon sözleşmesi', scan: 'Cüzdanımdaki NFT’leri getir', empty: 'Bu cüzdanda doğrulanmış NFT bulunamadı.', saved: 'Koleksiyonuma ekle', unsave: 'Koleksiyonumdan çıkar', transfer: 'Cüzdana gönder', recipient: 'Alıcı TRON adresi', send: 'Transferi imzala', cancel: 'İptal', refresh: 'Yenile', loading: 'Blockchain kayıtları okunuyor…', warning: 'Yalnızca Shasta test ağı. Bu görünüm yalnızca kayıtlı koleksiyon sözleşmesindeki NFT’leri tarar. Test TRX gerçek para değildir.', savedTitle: 'Koleksiyonuma eklediklerim', noSaved: 'Henüz kişisel koleksiyonuna eser eklemedin.', details: 'Token ayrıntıları', success: 'İşlem blockchain üzerinde doğrulandı.', noWallet: 'Önce cüzdan bağla.', badAddress: 'Geçerli bir TRON adresi gir.', explorer: 'Shasta TRONSCAN’da görüntüle' },
  en: { eyebrow: 'PERSONAL NFT INVENTORY', title: 'My NFT Pool', intro: 'View MAVRION CLASSIC NFTs held by your connected wallet on Shasta. Your wallet remains the owner; MAVRION never holds your assets.', connect: 'Connect Trust Wallet', tronlink: 'Connect TronLink', disconnect: 'Disconnect', wallet: 'Connected wallet', contract: 'NFT collection contract', scan: 'Load my NFTs', empty: 'No verified NFTs were found in this wallet.', saved: 'Add to my collection', unsave: 'Remove from my collection', transfer: 'Send to wallet', recipient: 'Recipient TRON address', send: 'Sign transfer', cancel: 'Cancel', refresh: 'Refresh', loading: 'Reading blockchain records…', warning: 'Shasta testnet only. This view scans NFTs in the configured collection contract only. Test TRX has no real value.', savedTitle: 'My saved collection', noSaved: 'You have not added any pieces to your personal collection yet.', details: 'Token details', success: 'Transaction confirmed on-chain.', noWallet: 'Connect a wallet first.', badAddress: 'Enter a valid TRON address.', explorer: 'View on Shasta TRONSCAN' },
}
export function NFTPool({ language, onOpenMarketplace, onOpenCollectors }: { language: Language; onOpenMarketplace: () => void; onOpenCollectors: () => void }) {
  const t = words[language]
  const trust = useMemo(() => new TrustAdapter(), [])
  const tronlink = useMemo(() => new TronLinkAdapter(), [])
  const tw = useMemo(() => new TronWeb({ fullHost: NODE }), [])
  const [adapter, setAdapter] = useState<Adapter | null>(null)
  const [wallet, setWallet] = useState('')
  const [contractAddress, setContractAddress] = useState(() => { try { return localStorage.getItem('mavrion-classic-shasta-contract') || '' } catch { return '' } })
  const [items, setItems] = useState<OwnedNft[]>([])
  const [savedIds, setSavedIds] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem('mavrion-classic-my-collection-v1') || '[]') } catch { return [] } })
  const [recipient, setRecipient] = useState('')
  const [transferId, setTransferId] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const contract = () => tw.contract(ABI as any, contractAddress)
  async function connect(next: Adapter) {
    setBusy(true); setError(''); setMessage('')
    try { await next.connect(); if (!next.address) throw new Error('Wallet address unavailable.'); setAdapter(next); setWallet(next.address) }
    catch (e) { setError(e instanceof Error ? e.message : String(e)) } finally { setBusy(false) }
  }
  async function disconnect() { if (adapter) try { await adapter.disconnect() } catch {} setAdapter(null); setWallet(''); setItems([]) }
  async function load() {
    if (!wallet) { setError(t.noWallet); return }
    if (!TronWeb.isAddress(contractAddress)) { setError(t.badAddress); return }
    setBusy(true); setError(''); setMessage('')
    try {
      const c = await contract()
      const count = Number(await c.nextTokenId().call())
      if (!Number.isSafeInteger(count) || count < 0 || count > 500) throw new Error('Collection exceeds the safe scan limit of 500 token IDs.')
      const owned: OwnedNft[] = []
      for (let i = 0; i < count; i++) {
        try {
          const owner = await c.ownerOf(i).call()
          if (tw.address.toHex(owner).toLowerCase() !== tw.address.toHex(wallet).toLowerCase()) continue
          const uri = String(await c.tokenURI(i).call())
          let name = 'MAVRION CLASSIC NFT', description = '', image = ''
          if (uri.startsWith('https://')) {
            try { const response = await fetch(uri); if (response.ok) { const meta = await response.json(); if (typeof meta.name === 'string') name = meta.name; if (typeof meta.description === 'string') description = meta.description; if (typeof meta.image === 'string' && meta.image.startsWith('https://')) image = meta.image } } catch {}
          }
          owned.push({ tokenId: String(i), name, description, image, uri, saved: savedIds.includes(String(i)) })
        } catch {}
      }
      setItems(owned)
      setMessage(owned.length ? String(owned.length) + (language === 'tr' ? ' NFT doğrulandı.' : ' NFTs verified.') : t.empty)
    } catch (e) { setError(e instanceof Error ? e.message : String(e)) } finally { setBusy(false) }
  }
  function toggleSaved(id: string) {
    const next = savedIds.includes(id) ? savedIds.filter(x => x !== id) : [...savedIds, id]
    setSavedIds(next); try { localStorage.setItem('mavrion-classic-my-collection-v1', JSON.stringify(next)) } catch {}
    setItems(old => old.map(item => item.tokenId === id ? { ...item, saved: next.includes(id) } : item))
  }
  async function transfer(item: OwnedNft) {
    if (!adapter || !wallet) { setError(t.noWallet); return }
    if (!TronWeb.isAddress(recipient)) { setError(t.badAddress); return }
    setBusy(true); setError(''); setMessage('')
    try {
      const tx = await tw.transactionBuilder.triggerSmartContract(contractAddress, 'safeTransferFrom(address,address,uint256)', { feeLimit: 100_000_000, callValue: 0 }, [{ type: 'address', value: wallet }, { type: 'address', value: recipient.trim() }, { type: 'uint256', value: item.tokenId }], wallet)
      if (!tx.result?.result || !tx.transaction) throw new Error('Could not prepare NFT transfer.')
      const signed = await adapter.signTransaction(tx.transaction)
      const txId = signed.txID || tx.transaction.txID
      if (!txId) throw new Error('Wallet returned no transaction ID.')
      const sent = await tw.trx.sendRawTransaction(signed)
      if (!sent.result) throw new Error('Shasta rejected the signed transaction.')
      let receipt: any = null
      for (let i = 0; i < 60; i++) { receipt = await tw.trx.getTransactionInfo(txId); if (receipt?.id) break; await new Promise(resolve => setTimeout(resolve, 1000)) }
      if (!receipt?.id || receipt.result === 'FAILED' || receipt.receipt?.result !== 'SUCCESS') throw new Error('Transfer was not confirmed. Check TRONSCAN before retrying.')
      setMessage(t.success + ' ' + txId); setTransferId(null); setRecipient(''); await load()
    } catch (e) { setError(e instanceof Error ? e.message : String(e)) } finally { setBusy(false) }
  }
  const savedItems = items.filter(item => savedIds.includes(item.tokenId))
  return <section className="nft-pool-page">
    <header className="nft-pool-heading"><p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p>{t.intro}</p></header>
    <div className="nft-pool-panel">
      <div className="marketplace-wallet-actions">
        <button className="button button-primary" disabled={busy} onClick={() => void connect(trust)}>{t.connect}</button>
        <button className="button button-quiet" disabled={busy} onClick={() => void connect(tronlink)}>{t.tronlink}</button>
        {adapter && <button className="button button-quiet" disabled={busy} onClick={() => void disconnect()}>{t.disconnect}</button>}
      </div>
      {wallet && <p className="marketplace-wallet">{t.wallet}: {wallet}</p>}
      <label>{t.contract}<input value={contractAddress} onChange={e => { setContractAddress(e.target.value.trim()); try { localStorage.setItem('mavrion-classic-shasta-contract', e.target.value.trim()) } catch {} }} placeholder="T…" spellCheck={false}/></label>
      <div className="marketplace-wallet-actions"><button className="button button-primary" disabled={busy || !wallet} onClick={() => void load()}>{busy ? t.loading : t.scan}</button><button className="button button-quiet" disabled={busy || !wallet} onClick={() => void load()}>{t.refresh}</button></div>
      {message && <p className="marketplace-help" role="status">{message}</p>}{error && <p className="testnet-error" role="alert">{error}</p>}
      <p className="marketplace-help">{t.warning}</p>
    </div>
    <section className="marketplace-section"><div className="marketplace-section-heading"><h2>{language === 'tr' ? 'Cüzdanımdaki NFT’ler' : 'NFTs in my wallet'}</h2><span>{items.length}</span></div>
      {items.length === 0 ? <p className="marketplace-empty">{t.empty}</p> : <div className="marketplace-grid">{items.map(item => <article className="marketplace-card" key={item.tokenId}>{item.image ? <img src={item.image} alt={item.name}/> : <div className="marketplace-art-placeholder">M</div>}<div className="marketplace-card-copy"><span className="marketplace-card-status">TRON SHASTA · TOKEN #{item.tokenId}</span><h3>{item.name}</h3><p>{item.description}</p><dl><div><dt>Token ID</dt><dd>{item.tokenId}</dd></div><div><dt>Contract</dt><dd>{contractAddress.slice(0,8)}…{contractAddress.slice(-5)}</dd></div></dl><div className="marketplace-card-actions"><a href={`${EXPLORER}/#/contract/${contractAddress}`} target="_blank" rel="noreferrer">{t.explorer}</a><button className="button button-quiet" onClick={() => toggleSaved(item.tokenId)}>{item.saved ? t.unsave : t.saved}</button><button className="button button-quiet" onClick={() => { setTransferId(transferId === item.tokenId ? null : item.tokenId); setError('') }}>{t.transfer}</button></div>{transferId === item.tokenId && <div className="founder-offer-form"><label>{t.recipient}<input value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="T…" autoComplete="off"/></label><div className="marketplace-wallet-actions"><button className="button button-primary" disabled={busy} onClick={() => void transfer(item)}>{t.send}</button><button className="button button-quiet" onClick={() => setTransferId(null)}>{t.cancel}</button></div></div>}</div></article>)}</div>}
    </section>
    <section className="marketplace-section"><div className="marketplace-section-heading"><h2>{t.savedTitle}</h2></div>{savedItems.length ? <div className="marketplace-grid">{savedItems.map(item => <article className="marketplace-card" key={item.tokenId}><div className="marketplace-card-copy"><h3>{item.name}</h3><p>Token #{item.tokenId}</p></div></article>)}</div> : <p className="marketplace-empty">{t.noSaved}</p>}</section>
    <div className="marketplace-actions"><button className="button button-quiet" onClick={onOpenCollectors}>{language === 'tr' ? 'Koleksiyoncular bölümüne geç' : 'Open Collectors'}</button><button className="button button-quiet" onClick={onOpenMarketplace}>{language === 'tr' ? 'Pazar Yeri bölümüne geç' : 'Open Marketplace'}</button></div>
  </section>
}
