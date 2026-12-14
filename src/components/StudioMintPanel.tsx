import { useState } from 'react'
import { TronWeb } from 'tronweb'
import { useWalletSession } from '../contexts/WalletSessionContext'
import { mavrionClassicAbi, mavrionClassicBytecode, mavrionClassicDeployedBytecode } from '../chain/mavrionClassicArtifact'
import type { LocalCollectibleDraft } from '../types/domain'

type Language = 'en' | 'tr'

const SHASTA_NODE = 'https://api.shasta.trongrid.io'
const SHASTA_EXPLORER = 'https://shasta.tronscan.org'

const copy = {
  en: {
    eyebrow: 'STUDIO NFT WORKFLOW',
    title: 'Deploy and mint MAVRION CLASSIC',
    intro: 'A real TRC-721 testnet workflow. Your wallet signs each transaction; MAVRION never receives your private key or recovery phrase.',
    network: 'TRON SHASTA TESTNET ONLY',
    trust: 'Connect Trust Wallet',
    tronlink: 'Connect TronLink',
    disconnect: 'Disconnect',
    faucet: 'Get free Shasta test TRX',
    faucetNote: 'Test tokens have no financial value. Use a dedicated test wallet.',
    connected: 'Connected wallet',
    deploy: 'Deploy test collection',
    deploying: 'Waiting for wallet approval / confirmation…',
    contract: 'Shasta contract address',
    contractHint: 'Paste a previously deployed MAVRION CLASSIC Shasta contract address, or deploy one below.',
    metadataName: 'NFT name',
    metadataDescription: 'NFT description',
    imageUri: 'Public artwork image URI (HTTPS/IPFS/BTFS)',
    downloadMetadata: 'Download metadata JSON',
    storageNote: 'Studio artwork details are prefilled. Download the artwork from Studio, publish the image and metadata JSON to a public HTTPS/IPFS host, then paste the JSON URI below.',
    metadata: 'Public metadata JSON URI',
    metadataHint: 'https://…/metadata.json, ipfs://… or btfs://…',
    mint: 'Mint test NFT',
    minting: 'Preparing and confirming mint…',
    ready: 'Wallet connected. The connected account must be the owner of this collection contract.',
    deploySuccess: 'Collection deployed and confirmed on Shasta.',
    mintSuccess: 'NFT mint confirmed. Owner and metadata URI were read back from the chain.',
    noWallet: 'Connect Trust Wallet or TronLink first.',
    ownerMismatch: 'This connected wallet is not the owner of this contract. Only the deploying owner can mint.',
    invalidAddress: 'Enter a valid TRON Shasta contract address.',
    invalidMetadata: 'Enter a public HTTPS, IPFS or BTFS metadata JSON URI.',
    metadataInvalidJson: 'The metadata URL did not return valid NFT JSON (name, description and image are required).',
    publicNotice: 'Metadata and image must be publicly accessible. Do not publish full VINs, identity details, private documents or unverified ownership claims.',
    trustBrowser: 'For Trust Wallet on Android, open this site directly inside Trust Wallet’s in-app DApp browser. A jump from an external browser may not connect.',
    fallback: 'If Trust Wallet cannot sign a Shasta transaction, use a dedicated TronLink Shasta test account. Do not import or share a mainnet secret phrase.',
    ownerMint: 'Minting is owner-only. The wallet that deploys this contract becomes its owner.',
    fees: 'Shasta test TRX only. The displayed fee limits are maximum caps, not fixed charges. Review the wallet prompt and cancel if anything looks unexpected.',
    result: 'Confirmed testnet result',
    tokenId: 'Token ID',
    tx: 'Transaction',
    contractLink: 'View contract on Shasta TRONSCAN',
    txLink: 'View transaction on Shasta TRONSCAN',
    error: 'The operation did not complete',
    working: 'Working…',
  },
  tr: {
    eyebrow: 'STÜDYO NFT İŞ AKIŞI',
    title: 'MAVRION CLASSIC koleksiyonunu dağıt ve NFT bas',
    intro: 'Gerçek TRC-721 test ağı akışı. Her işlemi kendi cüzdanın imzalar; MAVRION özel anahtarını veya kurtarma kelimelerini almaz.',
    network: 'YALNIZCA TRON SHASTA TEST AĞI',
    trust: 'Trust Wallet bağla',
    tronlink: 'TronLink bağla',
    disconnect: 'Bağlantıyı kes',
    faucet: 'Ücretsiz Shasta test TRX al',
    faucetNote: 'Test tokenlarının finansal değeri yoktur. Yalnızca test için ayrı bir cüzdan kullan.',
    connected: 'Bağlı cüzdan',
    deploy: 'Test koleksiyonunu dağıt',
    deploying: 'Cüzdan onayı / ağ doğrulaması bekleniyor…',
    contract: 'Shasta sözleşme adresi',
    contractHint: 'Daha önce dağıtılmış MAVRION CLASSIC Shasta sözleşme adresini yapıştır veya aşağıdan yenisini dağıt.',
    metadataName: 'NFT adı',
    metadataDescription: 'NFT açıklaması',
    imageUri: 'Herkese açık eser görseli adresi (HTTPS/IPFS/BTFS)',
    downloadMetadata: 'Metadata JSON indir',
    storageNote: 'Stüdyo eser bilgileri otomatik aktarıldı. Görseli Stüdyo’dan indir; görseli ve metadata JSON dosyasını herkese açık HTTPS/IPFS depolamaya yükle, sonra JSON adresini aşağıya yapıştır.',
    metadata: 'Herkese açık metadata JSON adresi',
    metadataHint: 'https://…/metadata.json, ipfs://… veya btfs://…',
    mint: 'Test NFT bas',
    minting: 'Mint işlemi hazırlanıyor ve doğrulanıyor…',
    ready: 'Cüzdan bağlı. Bağlı hesabın bu koleksiyon sözleşmesinin sahibi olması gerekir.',
    deploySuccess: 'Koleksiyon Shasta ağına dağıtıldı ve doğrulandı.',
    mintSuccess: 'NFT basımı doğrulandı. Sahip ve metadata adresi blockchain üzerinden tekrar okundu.',
    noWallet: 'Önce Trust Wallet veya TronLink bağla.',
    ownerMismatch: 'Bağlı cüzdan bu sözleşmenin sahibi değil. Yalnızca dağıtımı yapan sahip mint edebilir.',
    invalidAddress: 'Geçerli bir TRON Shasta sözleşme adresi gir.',
    invalidMetadata: 'Herkese açık HTTPS, IPFS veya BTFS metadata JSON adresi gir.',
    metadataInvalidJson: 'Metadata adresi geçerli NFT JSON döndürmedi (name, description ve image alanları gerekli).',
    publicNotice: 'Metadata ve görsel herkese açık erişilebilir olmalı. Tam VIN/şasi numarası, kimlik bilgisi, özel belge veya doğrulanmamış sahiplik iddiası yayımlama.',
    trustBrowser: 'Android Trust Wallet için bu siteyi doğrudan Trust Wallet içindeki DApp tarayıcısından aç. Harici tarayıcıdan uygulamaya geçiş bağlantıyı kuramayabilir.',
    fallback: 'Trust Wallet Shasta işlemini imzalayamazsa özel bir TronLink Shasta test hesabı kullan. Ana ağ kurtarma kelimelerini içe aktarma veya paylaşma.',
    ownerMint: 'Mint yetkisi yalnızca sözleşme sahibindedir. Bu sözleşmeyi dağıtan cüzdan sahibi olur.',
    fees: 'Yalnızca Shasta test TRX kullanılır. Gösterilen işlem limitleri azami üst sınırdır, sabit ücret değildir. Cüzdan onayını dikkatle incele; beklenmeyen bir şey görürsen iptal et.',
    result: 'Doğrulanmış test ağı sonucu',
    tokenId: 'Token ID',
    tx: 'İşlem',
    contractLink: 'Shasta TRONSCAN sözleşmesini görüntüle',
    txLink: 'Shasta TRONSCAN işlemini görüntüle',
    error: 'İşlem tamamlanamadı',
    working: 'İşleniyor…',
  },
} satisfies Record<Language, Record<string, string>>

async function waitForReceipt(tronWeb: TronWeb, txId: string) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const info = await tronWeb.trx.getTransactionInfo(txId)
    if (info && info.id) return info
    await new Promise(resolve => setTimeout(resolve, 1000))
  }
  throw new Error('Transaction confirmation timed out. Check the transaction on Shasta TRONSCAN before retrying.')
}

async function verifyMavrionContract(tronWeb: TronWeb, address: string) {
  const deployed = await tronWeb.trx.getContractInfo(address)
  const actualBytecode = String(deployed?.runtimecode || '').replace(/^0x/, '').toLowerCase()
  const expectedBytecode = mavrionClassicDeployedBytecode.replace(/^0x/, '').toLowerCase()
  if (!actualBytecode || actualBytecode !== expectedBytecode) {
    throw new Error('This address does not contain the exact MAVRION CLASSIC contract compiled for this release.')
  }
  return tronWeb.contract(mavrionClassicAbi as any, address)
}

async function validateMetadata(uri: string) {
  if (uri.startsWith('ipfs://') || uri.startsWith('btfs://')) return
  if (!uri.startsWith('https://')) throw new Error('Enter a public HTTPS or IPFS metadata URI.')
  const response = await fetch(uri)
  if (!response.ok) throw new Error('Metadata URL is not publicly reachable.')
  const metadata: unknown = await response.json()
  if (!metadata || typeof metadata !== 'object') throw new Error('Metadata JSON is invalid.')
  const value = metadata as Record<string, unknown>
  if (typeof value.name !== 'string' || !value.name.trim() ||
      typeof value.description !== 'string' ||
      typeof value.image !== 'string' ||
      !(value.image.startsWith('https://') || value.image.startsWith('ipfs://') || value.image.startsWith('btfs://'))) {
    throw new Error('NFT metadata must include name, description and a public HTTPS/IPFS image URI.')
  }
}

export function StudioMintPanel({ language, collectible }: { language: Language; collectible: LocalCollectibleDraft | null }) {
  const t = copy[language]
  const { adapter, wallet: walletAddress, connectTrust, connectTronLink, disconnect } = useWalletSession()
  const [contractAddress, setContractAddress] = useState(() => {
    try { return window.localStorage.getItem('mavrion-classic-shasta-contract') || '' } catch { return '' }
  })
  const [metadataUri, setMetadataUri] = useState('')
  const [metadataName, setMetadataName] = useState(collectible?.title || '')
  const [metadataDescription, setMetadataDescription] = useState(collectible?.description || '')
  const [imageUri, setImageUri] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ tokenId: string; txId: string; contract: string } | null>(null)

  function saveContractAddress(value: string) {
    setContractAddress(value)
    try { window.localStorage.setItem('mavrion-classic-shasta-contract', value) } catch { /* Local persistence is optional. */ }
  }

  async function connectWallet(useTrust: boolean) {
    setBusy(true); setError(''); setNotice('')
    try {
      if (useTrust) await connectTrust()
      else await connectTronLink()
      setNotice(t.ready)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause))
    } finally { setBusy(false) }
  }

  async function disconnectWallet() {
    setBusy(true)
    await disconnect()
    setNotice('')
    setBusy(false)
  }

  async function deployCollection() {
    if (!adapter || !walletAddress) { setError(t.noWallet); return }
    setBusy(true); setError(''); setNotice(''); setResult(null)
    try {
      const tronWeb = new TronWeb({ fullHost: SHASTA_NODE })
      const transaction = await tronWeb.transactionBuilder.createSmartContract({
        abi: mavrionClassicAbi as any,
        bytecode: mavrionClassicBytecode,
        feeLimit: 1_000_000_000,
        userFeePercentage: 100,
        originEnergyLimit: 10_000_000,
        callValue: 0,
        parameters: [],
      }, walletAddress)
      const signed = await adapter.signTransaction(transaction)
      const txId = signed.txID || transaction.txID
      if (!txId) throw new Error('The wallet returned no transaction ID.')
      const broadcast = await tronWeb.trx.sendRawTransaction(signed)
      if (!broadcast.result) throw new Error('Shasta rejected the signed deployment transaction.')
      const receipt = await waitForReceipt(tronWeb, txId)
      if (receipt.result === 'FAILED' || receipt.receipt?.result !== 'SUCCESS') {
        throw new Error('The deployment transaction was not successful. Check the receipt before retrying.')
      }
      const rawAddress = receipt.contract_address || transaction.contract_address
      if (!rawAddress) throw new Error('Deployment was confirmed but no contract address was returned.')
      const deployedAddress = tronWeb.address.fromHex(rawAddress)
      await verifyMavrionContract(tronWeb, deployedAddress)
      saveContractAddress(deployedAddress)
      setNotice(t.deploySuccess)
      setResult({ tokenId: '—', txId, contract: deployedAddress })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause))
    } finally { setBusy(false) }
  }

  function downloadMetadataJson() {
    if (!metadataName.trim() || !metadataDescription.trim() ||
        !(imageUri.startsWith('https://') || imageUri.startsWith('ipfs://') || imageUri.startsWith('btfs://'))) {
      setError(t.invalidMetadata)
      return
    }
    const metadata = {
      name: metadataName.trim(),
      description: metadataDescription.trim(),
      image: imageUri.trim(),
      attributes: [{ trait_type: 'Collection', value: 'MAVRION CLASSIC' }],
    }
    const blob = new Blob([JSON.stringify(metadata, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'mavrion-classic-nft-metadata.json'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    URL.revokeObjectURL(url)
    setError('')
    setNotice(t.storageNote)
  }

  async function mintCollectible() {
    if (!adapter || !walletAddress) { setError(t.noWallet); return }
    if (!TronWeb.isAddress(contractAddress)) { setError(t.invalidAddress); return }
    if (!metadataUri.startsWith('https://') && !metadataUri.startsWith('ipfs://') && !metadataUri.startsWith('btfs://')) { setError(t.invalidMetadata); return }
    setBusy(true); setError(''); setNotice(''); setResult(null)
    try {
      await validateMetadata(metadataUri)
      const tronWeb = new TronWeb({ fullHost: SHASTA_NODE })
      const contract = await verifyMavrionContract(tronWeb, contractAddress)
      const owner = await contract.owner().call()
      if (tronWeb.address.toHex(owner).toLowerCase() !== tronWeb.address.toHex(walletAddress).toLowerCase()) {
        throw new Error(t.ownerMismatch)
      }
      const tokenId = String(await contract.nextTokenId().call())
      const built = await tronWeb.transactionBuilder.triggerSmartContract(
        contractAddress,
        'safeMint(address,string)',
        { feeLimit: 100_000_000, callValue: 0 },
        [
          { type: 'address', value: walletAddress },
          { type: 'string', value: metadataUri },
        ],
        walletAddress,
      )
      if (!built.result?.result || !built.transaction) throw new Error('Could not prepare the Shasta mint transaction.')
      const signed = await adapter.signTransaction(built.transaction)
      const txId = signed.txID || built.transaction.txID
      if (!txId) throw new Error('The wallet returned no transaction ID.')
      const broadcast = await tronWeb.trx.sendRawTransaction(signed)
      if (!broadcast.result) throw new Error('Shasta rejected the signed mint transaction.')
      const receipt = await waitForReceipt(tronWeb, txId)
      if (receipt.result === 'FAILED' || receipt.receipt?.result !== 'SUCCESS') {
        throw new Error('The mint transaction was not successful. Check the receipt before retrying.')
      }
      const confirmedOwner = await contract.ownerOf(tokenId).call()
      const confirmedUri = await contract.tokenURI(tokenId).call()
      if (tronWeb.address.toHex(confirmedOwner).toLowerCase() !== tronWeb.address.toHex(walletAddress).toLowerCase() || confirmedUri !== metadataUri) {
        throw new Error('Transaction was included, but the independent owner/metadata read-back did not match.')
      }
      try {
        const key = 'mavrion-classic-recent-mints-v1:' + walletAddress.toLowerCase()
        const previous = JSON.parse(window.localStorage.getItem(key) || '[]') as Array<{ contract: string; tokenId: string; txId: string; mintedAt: string }>
        const record = { contract: contractAddress, tokenId, txId, mintedAt: new Date().toISOString() }
        const next = [record, ...previous.filter(item => !(item.contract === contractAddress && item.tokenId === tokenId))].slice(0, 50)
        window.localStorage.setItem(key, JSON.stringify(next))
      } catch { /* Recent mint history is a convenience; on-chain ownership remains authoritative. */ }
      setNotice(t.mintSuccess)
      setResult({ tokenId, txId, contract: contractAddress })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause))
    } finally { setBusy(false) }
  }

  return (
    <section className="testnet-mint-panel section-wrap" id="nft-testnet">
      <div className="testnet-mint-heading">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <span>{t.network}</span>
      </div>

      <div className="testnet-wallet-actions">
        <button type="button" onClick={() => connectWallet(true)} disabled={busy}>{t.trust}</button>
        <button type="button" onClick={() => connectWallet(false)} disabled={busy}>{t.tronlink}</button>
        {adapter && <button type="button" onClick={disconnectWallet} disabled={busy}>{t.disconnect}</button>}
      </div>

      {collectible?.artworkDataUrl && <div className="studio-mint-selected-work"><img src={collectible.artworkDataUrl} alt={collectible.title}/><div><strong>{collectible.title}</strong><p>{collectible.collectionName || 'MAVRION CLASSIC'}</p><small>{language === 'tr' ? 'Stüdyo eserinden doğrudan aktarıldı' : 'Loaded directly from your Studio artwork'}</small></div></div>}
      {walletAddress && <p className="testnet-wallet-address"><strong>{t.connected}:</strong> {walletAddress}</p>}
      <p className="testnet-note"><a href="https://shasta.tronex.io/join/getJoinPage" target="_blank" rel="noreferrer">{t.faucet}</a> · {t.faucetNote}</p>
      <p className="testnet-note">{t.trustBrowser}</p>
      <p className="testnet-note">{t.fallback}</p>
      <p className="testnet-note">{t.ownerMint}</p>

      <div className="testnet-mint-grid">
        <article>
          <h3>{t.deploy}</h3>
          <p>{t.fees}</p>
          <button type="button" onClick={deployCollection} disabled={!adapter || busy}>{busy ? t.working : t.deploy}</button>
        </article>
        <article>
          <h3>{t.contract}</h3>
          <p>{t.contractHint}</p>
          <input value={contractAddress} onChange={event => saveContractAddress(event.target.value.trim())} placeholder="T…" autoComplete="off" spellCheck={false}/>
          {contractAddress && TronWeb.isAddress(contractAddress) && <a href={`${SHASTA_EXPLORER}/#/contract/${contractAddress}`} target="_blank" rel="noreferrer">{t.contractLink}</a>}
          <label>{t.metadataName}<input value={metadataName} onChange={event => setMetadataName(event.target.value)} autoComplete="off"/></label>
          <label>{t.metadataDescription}<textarea value={metadataDescription} onChange={event => setMetadataDescription(event.target.value)} rows={3}/></label>
          <label>{t.imageUri}<input value={imageUri} onChange={event => setImageUri(event.target.value.trim())} placeholder="https://…, ipfs://… or btfs://…" autoComplete="url" spellCheck={false}/></label>
          <button type="button" onClick={downloadMetadataJson} disabled={busy}>{t.downloadMetadata}</button>
          <p>{t.storageNote}</p>
          <label>{t.metadata}<input value={metadataUri} onChange={event => setMetadataUri(event.target.value.trim())} placeholder={t.metadataHint} autoComplete="url" spellCheck={false}/></label>
          <p>{t.publicNotice}</p>
          <button type="button" onClick={mintCollectible} disabled={!adapter || busy}>{busy ? t.minting : t.mint}</button>
        </article>
      </div>

      {notice && <p className="testnet-success" role="status">{notice}</p>}
      {error && <p className="testnet-error" role="alert"><strong>{t.error}:</strong> {error}</p>}
      {result && <div className="testnet-result">
        <h3>{t.result}</h3>
        <p><strong>{t.contract}:</strong> {result.contract}</p>
        <p><strong>{t.tokenId}:</strong> {result.tokenId}</p>
        <p><strong>{t.tx}:</strong> {result.txId}</p>
        <a href={`${SHASTA_EXPLORER}/#/transaction/${result.txId}`} target="_blank" rel="noreferrer">{t.txLink}</a>
      </div>}
    </section>
  )
}
